# Architecture Diagram

## Content Generation Flow

```mermaid
graph TD
    A[User Form Input<br/>Intent + Market + Keyword] --> B[POST /api/generate]
    B --> C[ContentGenerator.generateContent()]

    C --> D{Try GPT-4}
    D -->|Success| J[Format Output]
    D -->|API Error| E{Retry GPT-4}

    E -->|Success| J
    E -->|Still Fails| F{Try GPT-3.5}

    F -->|Success| J
    F -->|Fails| G[Static Template Fallback]

    G --> J
    J --> K[Structured JSON Response]

    K --> L[Frontend Display]
    K --> M[Schema JSON-LD Injection]

    N[promptLibrary.json<br/>- Prompts<br/>- Filters<br/>- CTAs<br/>- Schema Types] --> C
    O[Fallback Templates<br/>- Static Content<br/>- Emergency Responses] --> G

    P[Comprehensive Logging<br/>- Timestamps<br/>- Success/Failure<br/>- Error Details] --> C

    style D fill:#e3f2fd
    style E fill:#fff8e1
    style F fill:#fff8e1
    style G fill:#ffebee
    style J fill:#e8f5e8
    style K fill:#f3e5f5
```

## Component Architecture

```mermaid
graph LR
    A[Next.js App] --> B[ContentForm Component]
    A --> C[ContentOutput Component]
    A --> D[API Route /api/generate]

    D --> E[ContentGenerator Class]
    E --> F[promptLibrary.json]
    E --> G[Mock GPT Responses]

    B --> H[Form State Management]
    C --> I[Output Rendering]
    C --> J[Log Display]
    C --> K[Schema Preview]

    style E fill:#e8f5e8
    style F fill:#fff3e0
    style G fill:#e1f5fe
```

## Data Flow

```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend Form
    participant A as API Route
    participant C as ContentGenerator
    participant G as GPT Mock
    participant T as Template

    U->>F: Select intent + market
    F->>A: POST /api/generate
    A->>C: generateContent()

    C->>G: Try GPT-4
    alt GPT-4 Success
        G->>C: Content response
    else GPT-4 Fails
        C->>G: Retry GPT-4
        alt Retry Success
            G->>C: Content response
        else Retry Fails
            C->>G: Try GPT-3.5
            alt GPT-3.5 Success
                G->>C: Content response
            else All Fail
                C->>T: Use static template
                T->>C: Fallback content
            end
        end
    end

    C->>A: Formatted JSON
    A->>F: Response with logs
    F->>U: Display content + logs
```

## System Architecture Overview

### 1. Input Layer

- **ContentForm Component**: Handles user input (intent, market, keyword)
- **Form Validation**: Ensures required fields are provided
- **State Management**: React hooks for form state and loading states

### 2. API Layer

- **Next.js API Route**: `/api/generate` endpoint
- **Request Processing**: Validates input and calls ContentGenerator
- **Error Handling**: Returns structured error responses
- **Response Formatting**: Ensures consistent JSON output

### 3. Business Logic Layer

- **ContentGenerator Class**: Core content generation logic
- **Fallback Chain**: Implements GPT-4 → Retry → GPT-3.5 → Template
- **Logging System**: Comprehensive logging for debugging and monitoring
- **Schema Generation**: Creates JSON-LD structured data

### 4. Data Layer

- **promptLibrary.json**: Centralized configuration for prompts and metadata
- **Mock GPT Responses**: Simulated API responses for demonstration
- **Fallback Templates**: Static content for when all AI models fail

### 5. Presentation Layer

- **ContentOutput Component**: Displays generated content with styling
- **Log Viewer**: Shows generation process and fallback chain
- **Schema Display**: Renders JSON-LD for SEO preview
- **Responsive Design**: Mobile-first UI with Tailwind CSS

## Key Design Decisions

### 1. Fallback Strategy

- **Progressive Degradation**: Start with best model, fall back gracefully
- **Comprehensive Logging**: Track every step for debugging
- **Never Fail**: Always return content, even if static

### 2. Modular Architecture

- **Separation of Concerns**: Clear boundaries between components
- **Reusable Components**: Form and output components can be reused
- **Configuration-Driven**: Prompts and settings in JSON files

### 3. Production Readiness

- **Error Boundaries**: Graceful error handling throughout
- **Loading States**: User feedback during generation
- **SEO Optimization**: JSON-LD schema injection
- **Performance**: Efficient React patterns and minimal re-renders

### 4. Scalability Considerations

- **Intent-Based System**: Easy to add new content types
- **Market Support**: Built-in internationalization structure
- **Caching Ready**: Architecture supports Redis/memory caching
- **A/B Testing Ready**: Prompt variants can be easily tested

This architecture provides a robust, scalable foundation for GPT-powered content generation with comprehensive fallback logic and production-ready features.
