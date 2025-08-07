# GPT Content Generation Demo

A production-ready content generation pipeline with fallback logic and structured JSON output for casino affiliate content.

## 🏗️ Architecture Overview

The system implements a robust fallback chain: **GPT-4 → Retry → GPT-3.5 → Static Template** with comprehensive logging and error handling.

## 🚀 Features

### ✅ Core Requirements Met

1. **promptLibrary.json** - Centralized prompt configuration

   - `compareCasinos` intent with casino comparison prompts
   - `fastWithdrawals` intent with withdrawal-focused prompts
   - Structured filters, CTAs, and schema injection types

2. **Fallback Chain Logic**

   - GPT-4 → Retry → GPT-3.5 → Static Template
   - Comprehensive error handling and logging
   - Mock API responses for demonstration

3. **Structured JSON Output**

   ```json
   {
     "summaryText": "Generated summary...",
     "sections": [{"title": "...", "content": "..."}],
     "filters": ["license_type", "game_providers", ...],
     "cta": {"title": "...", "buttonText": "...", "url": "..."},
     "schemaLD": {"@context": "https://schema.org", ...}
   }
   ```

4. **Production-Ready Frontend**
   - Form input for intent, market, and keyword selection
   - Real-time output viewer with formatted content
   - Generation logs and metadata display
   - Responsive design with Tailwind CSS

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS 4
- **Content Generation**: Custom ContentGenerator class
- **Mock Data**: Structured GPT responses for demonstration
- **Schema**: JSON-LD for SEO optimization

## 📦 Installation & Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
npm start
```

## 🎯 Usage

1. **Select Content Intent**: Choose between "Compare Casinos" or "Fast Withdrawals"
2. **Choose Market**: Select target market (US, NO, SE, UK)
3. **Add Keywords**: Optional keyword targeting
4. **Generate Content**: Click to start the generation process
5. **View Results**: See structured output, logs, and schema

## 🔧 Architecture Details

### ContentGenerator Class

The core `ContentGenerator` class implements the fallback chain:

```javascript
async generateContent(intent, market, keyword) {
  // 1. Try GPT-4
  // 2. Retry GPT-4
  // 3. Fallback to GPT-3.5
  // 4. Use static template
}
```

### Prompt Library Structure

```json
{
  "intents": {
    "intentName": {
      "prompt": "System prompt for GPT",
      "filters": ["filter1", "filter2"],
      "cta": {"title": "", "buttonText": "", "url": ""},
      "schemaInjection": "Review|Article"
    }
  },
  "fallbackTemplates": {
    "intentName": {
      "summaryText": "Fallback content",
      "sections": [...]
    }
  }
}
```

### Error Handling & Logging

- Comprehensive logging for each fallback step
- Error classification and retry logic
- Production-ready error responses
- Visual log display in frontend

## 🎨 Frontend Components

- **ContentForm**: Input form with validation
- **ContentOutput**: Structured content display
- **Schema Injection**: Automatic JSON-LD in document head

## 🚀 Production Considerations

1. **Real GPT Integration**: Replace mock responses with actual OpenAI API calls
2. **Caching**: Add Redis/memory caching for generated content
3. **Rate Limiting**: Implement API rate limiting
4. **Authentication**: Add user authentication if needed
5. **Analytics**: Track generation success rates and fallback usage
6. **Content Validation**: Add content quality checks
7. **A/B Testing**: Implement prompt variant testing

## 📊 Monitoring & Analytics

The system logs detailed information for each generation attempt:

- Success/failure rates by model
- Fallback usage statistics
- Generation timing metrics
- Error categorization

## 🔒 Security Features

- Input validation and sanitization
- Error message sanitization
- Safe JSON parsing
- XSS prevention in output display

## 📈 Scalability

- Modular architecture for easy extension
- Configurable fallback chains
- Intent-based prompt organization
- Market-specific customization support

## 📁 File Structure

```
demo-app/
├── promptLibrary.json          # Centralized prompts
├── src/
│   ├── app/
│   │   ├── api/generate/route.js  # API endpoint
│   │   ├── page.js               # Main demo page
│   │   └── layout.js             # Updated layout
│   ├── lib/
│   │   └── contentGenerator.js   # Core generation logic
│   └── components/
│       ├── ContentForm.js        # Input form
│       └── ContentOutput.js      # Output display
└── README.md                    # This documentation
```

## 🎯 Trial Task Completion

✅ **All requirements met:**

- promptLibrary.json with 2 intents
- Fallback chain: GPT-4 → Retry → GPT-3.5 → Template
- Structured JSON output with all required fields
- Production-ready frontend with form and output viewer
- Comprehensive logging and error handling
- Schema JSON-LD injection for SEO

---

**Demo URL**: Ready for Vercel deployment

**Development Time**: Complete implementation ready

**Next Steps**: Deploy to Vercel and integrate with real GPT APIs
