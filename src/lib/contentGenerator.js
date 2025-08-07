import promptLibrary from '../../promptLibrary.json';

// Mock GPT responses for demonstration
const mockGPTResponses = {
  gpt4: {
    compareCasinos: {
      summaryText: "After analyzing the top online casinos, we've identified the best options based on licensing, game variety, bonuses, and user experience. Our comparison reveals significant differences in withdrawal speeds, customer support quality, and bonus terms.",
      sections: [
        {
          title: "Licensed & Trustworthy Casinos",
          content: "The top-rated casinos hold licenses from the Malta Gaming Authority, UK Gambling Commission, and Curacao eGaming. These regulatory bodies ensure fair play, secure transactions, and player protection."
        },
        {
          title: "Game Variety & Software",
          content: "Leading casinos partner with providers like NetEnt, Microgaming, and Evolution Gaming, offering 2000+ slots, live dealer games, and exclusive titles with RTPs above 96%."
        },
        {
          title: "Bonuses & Promotions",
          content: "Welcome bonuses range from 100% to 500% match bonuses, with wagering requirements between 30x-50x. VIP programs offer cashback, exclusive bonuses, and personal account managers."
        }
      ]
    },
    fastWithdrawals: {
      summaryText: "Fast withdrawal casinos process payments within 0-24 hours, with e-wallets and crypto offering the quickest options. Traditional banking methods take 1-5 business days, while some casinos offer instant withdrawals for verified players.",
      sections: [
        {
          title: "Instant Withdrawal Methods",
          content: "E-wallets like Skrill, Neteller, and PayPal offer instant withdrawals. Cryptocurrency withdrawals (Bitcoin, Ethereum) are processed within 1 hour. Some casinos offer instant bank transfers through services like Trustly."
        },
        {
          title: "Verification & Limits",
          content: "KYC verification typically takes 24-72 hours. Daily withdrawal limits range from $5,000-$50,000. VIP players often enjoy higher limits and priority processing."
        }
      ]
    }
  },
  gpt35: {
    compareCasinos: {
      summaryText: "We've compared popular online casinos focusing on key factors like licensing, games, and bonuses to help you choose the right platform for your gaming needs.",
      sections: [
        {
          title: "Casino Comparison Overview",
          content: "Top casinos offer licensed gaming, diverse game selections, and competitive bonus packages with reasonable wagering requirements."
        }
      ]
    },
    fastWithdrawals: {
      summaryText: "Fast withdrawal casinos prioritize quick payment processing, with most offering withdrawals within 24 hours through various payment methods.",
      sections: [
        {
          title: "Quick Withdrawal Options",
          content: "E-wallets and cryptocurrency provide the fastest withdrawal times, while bank transfers may take longer but offer higher limits."
        }
      ]
    }
  }
};

class ContentGenerationError extends Error {
  constructor(message, step, originalError = null) {
    super(message);
    this.name = 'ContentGenerationError';
    this.step = step;
    this.originalError = originalError;
  }
}

export class ContentGenerator {
  constructor() {
    this.logs = [];
  }

  log(step, status, message, data = null) {
    const logEntry = {
      timestamp: new Date().toISOString(),
      step,
      status, // 'attempt', 'success', 'error', 'fallback'
      message,
      data
    };
    this.logs.push(logEntry);
    console.log(`[${step}] ${status}: ${message}`, data || '');
  }

  async mockGPTCall(model, intent, retryCount = 0) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, Math.random() * 1000 + 500));

    // Simulate failure rates for demonstration
    const failureRate = model === 'gpt-4' ? 0.3 : 0.2;
    if (Math.random() < failureRate && retryCount < 2) {
      throw new Error(`Mock ${model} API failure`);
    }

    const response = mockGPTResponses[model.replace('-', '')][intent];
    if (!response) {
      throw new Error(`No mock response for ${model} ${intent}`);
    }

    return response;
  }

  generateSchema(intent, content) {
    const intentConfig = promptLibrary.intents[intent];
    const schemaType = intentConfig.schemaInjection;

    const baseSchema = {
      "@context": "https://schema.org",
      "@type": schemaType,
      "name": content.sections[0]?.title || "Casino Content",
      "description": content.summaryText,
      "datePublished": new Date().toISOString(),
      "author": {
        "@type": "Organization",
        "name": "Casino Expert"
      }
    };

    if (schemaType === "Review") {
      return {
        ...baseSchema,
        "itemReviewed": {
          "@type": "Product",
          "name": "Online Casinos"
        },
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": 4.5,
          "bestRating": 5
        }
      };
    }

    return baseSchema;
  }

  async generateContent(intent, market = 'US', keyword = '') {
    this.logs = []; // Reset logs for each generation

    if (!promptLibrary.intents[intent]) {
      throw new ContentGenerationError(`Unknown intent: ${intent}`, 'validation');
    }

    const intentConfig = promptLibrary.intents[intent];
    this.log('validation', 'success', `Intent ${intent} validated`, { market, keyword });

    // Step 1: Try GPT-4
    try {
      this.log('gpt-4', 'attempt', 'Attempting GPT-4 content generation');
      const content = await this.mockGPTCall('gpt-4', intent);
      this.log('gpt-4', 'success', 'GPT-4 generation successful');

      return this.formatOutput(intent, content, 'gpt-4');
    } catch (error) {
      this.log('gpt-4', 'error', 'GPT-4 failed', error.message);
    }

    // Step 2: Retry GPT-4
    try {
      this.log('gpt-4-retry', 'attempt', 'Retrying GPT-4 content generation');
      const content = await this.mockGPTCall('gpt-4', intent, 1);
      this.log('gpt-4-retry', 'success', 'GPT-4 retry successful');

      return this.formatOutput(intent, content, 'gpt-4-retry');
    } catch (error) {
      this.log('gpt-4-retry', 'error', 'GPT-4 retry failed', error.message);
    }

    // Step 3: Try GPT-3.5
    try {
      this.log('gpt-3.5', 'attempt', 'Falling back to GPT-3.5');
      const content = await this.mockGPTCall('gpt-3.5', intent);
      this.log('gpt-3.5', 'success', 'GPT-3.5 generation successful');

      return this.formatOutput(intent, content, 'gpt-3.5');
    } catch (error) {
      this.log('gpt-3.5', 'error', 'GPT-3.5 failed', error.message);
    }

    // Step 4: Static Template Fallback
    this.log('template', 'fallback', 'Using static template fallback');
    const templateContent = promptLibrary.fallbackTemplates[intent];

    if (!templateContent) {
      throw new ContentGenerationError(`No fallback template for intent: ${intent}`, 'template');
    }

    return this.formatOutput(intent, templateContent, 'template');
  }

  formatOutput(intent, content, source) {
    const intentConfig = promptLibrary.intents[intent];

    const output = {
      summaryText: content.summaryText,
      sections: content.sections || [],
      filters: intentConfig.filters,
      cta: intentConfig.cta,
      schemaLD: this.generateSchema(intent, content),
      metadata: {
        intent,
        source,
        generatedAt: new Date().toISOString(),
        logs: this.logs
      }
    };

    this.log('formatting', 'success', `Content formatted successfully using ${source}`);
    return output;
  }

  getLogs() {
    return this.logs;
  }
}

export default ContentGenerator;