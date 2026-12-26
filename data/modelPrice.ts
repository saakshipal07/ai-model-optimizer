export type CacheOption = {
  duration?: "5m" | "30m" | "1h" | "provider-managed";

  // Price per 1 million tokens
  cacheHitPrice?: number;
  cacheWritePrice?: number;
  contextCachePrice?: number;

  // Whether a separate cache-write charge applies
  writeChargeStatus?: "required" | "none" | "unknown";

  notes?: string;
};



export type ModelPricing = {
  id: string;
  name: string;
  provider: string;

  tier: "flagship" | "mid-tier" | "smallest";

  // Price per 1 million tokens
  inputPrice: number;
  outputPrice: number;

  status: "active" | "deprecated";

  caching?: CacheOption[];
};

export const modelPricing: ModelPricing[] = [

 
  // OPENAI
 

  {
    id: "gpt-4o-mini",
    name: "gpt-4o-mini",
    provider: "OpenAI",
    tier: "smallest",
    inputPrice: 0.15,
    outputPrice: 0.60,
    status: "deprecated",
    caching: [
      {
        cacheHitPrice: 0.075,
        writeChargeStatus: "unknown"
      }
    ]
  },

  {
    id: "gpt-5.4",
    name: "gpt-5.4",
    provider: "OpenAI",
    tier: "flagship",
    inputPrice: 2.5,
    outputPrice: 15,
    status: "active",
    caching: [
      {
        cacheHitPrice: 0.075,
        writeChargeStatus: "unknown"
      }
    ]
  },

  {
    id: "gpt-5.4-mini",
    name: "gpt-5.4-mini",
    provider: "OpenAI",
    tier: "mid-tier",
    inputPrice: 0.75,
    outputPrice: 4.50,
    status: "active",
    caching: [
      {
        cacheHitPrice: 0.075,
        writeChargeStatus: "unknown"
      }
    ]
  },

  {
    id: "gpt-5.2",
    name: "gpt-5.2",
    provider: "OpenAI",
    tier: "flagship",
    inputPrice: 1.75,
    outputPrice: 14,
    status: "active",
    caching: [
      {
        cacheHitPrice: 0.175,
        writeChargeStatus: "unknown"
      }
    ]
  },

  {
    id: "gpt-5.6-luna",
    name: "gpt-5.6-luna",
    provider: "OpenAI",
    tier: "smallest",
    inputPrice: 0.20,
    outputPrice: 1.20,
    status: "active",
    caching: [
      {
        duration: "30m",
        cacheHitPrice: 0.20,
        cacheWritePrice: 0.25,
        writeChargeStatus: "required"
      }
    ]
  },

  {
    id: "gpt-5.6-terra",
    name: "gpt-5.6-terra",
    provider: "OpenAI",
    tier: "flagship",
    inputPrice: 2,
    outputPrice: 12,
    status: "active",
    caching: [
      {
        duration: "30m",
        cacheHitPrice: 0.20,
        cacheWritePrice: 2.50,
        writeChargeStatus: "required"
      }
    ]
  },

  {
    id: "gpt-6-luna",
    name: "gpt-6-luna",
    provider: "OpenAI",
    tier: "smallest",
    inputPrice: 0.10,
    outputPrice: 0.50,
    status: "active",
    caching: [
      {
        duration: "30m",
        cacheHitPrice: 0.02,
        cacheWritePrice: 0.25,
        writeChargeStatus: "required"
      }
    ]
  },

  {
    id: "gpt-6.1-terra",
    name: "gpt-6.1-terra",
    provider: "OpenAI",
    tier: "flagship",
    inputPrice: 1,
    outputPrice: 5,
    status: "active",
    caching: [
      {
        duration: "30m",
        cacheHitPrice: 0.05,
        cacheWritePrice: 1.25,
        writeChargeStatus: "required"
      }
    ]
  },


  // =========================
  // ANTHROPIC
  // =========================

  {
    id: "Claude Haiku 4.5",
    name: "Claude Haiku 4.5",
    provider: "Anthropic",
    tier: "smallest",
    inputPrice: 1,
    outputPrice: 5,
    status: "active",
    caching: [
      {
        duration: "5m",
        cacheWritePrice: 1.25,
        writeChargeStatus: "required",
        notes: "Cache-read price not supplied."
      },
      {
        duration: "1h",
        cacheWritePrice: 2,
        writeChargeStatus: "required",
        notes: "Cache-read price not supplied."
      }
    ]
  },

  {
    id: "Claude Sonnet 4.5",
    name: "Claude Sonnet 4.5",
    provider: "Anthropic",
    tier: "mid-tier",
    inputPrice: 3,
    outputPrice: 15,
    status: "deprecated",
    caching: [
      {
        duration: "5m",
        cacheWritePrice: 3.75,
        writeChargeStatus: "required",
        notes: "Cache-read price not supplied."
      },
      {
        duration: "1h",
        cacheWritePrice: 6,
        writeChargeStatus: "required",
        notes: "Cache-read price not supplied."
      }
    ]
  },

  {
    id: "Claude Sonnet 5.5",
    name: "Claude Sonnet 5.5",
    provider: "Anthropic",
    tier: "mid-tier",
    inputPrice: 2,
    outputPrice: 10,
    status: "active",
    caching: [
      {
        duration: "5m",
        cacheWritePrice: 2.50,
        writeChargeStatus: "required",
        notes: "Cache-read price not supplied."
      },
      {
        duration: "1h",
        cacheWritePrice: 4,
        writeChargeStatus: "required",
        notes: "Cache-read price not supplied."
      }
    ]
  },

  {
    id: "Claude Sonnet 5.6",
    name: "Claude Sonnet 5.6",
    provider: "Anthropic",
    tier: "mid-tier",
    inputPrice: 2,
    outputPrice: 10,
    status: "active",
    caching: [
      {
        duration: "5m",
        cacheWritePrice: 2.50,
        writeChargeStatus: "required",
        notes: "Cache-read price not supplied."
      },
      {
        duration: "1h",
        cacheWritePrice: 4,
        writeChargeStatus: "required",
        notes: "Cache-read price not supplied."
      }
    ]
  },

  {
    id: "Claude Opus 5.6",
    name: "Claude Opus 5.6",
    provider: "Anthropic",
    tier: "flagship",
    inputPrice: 4,
    outputPrice: 20,
    status: "active",
    caching: [
      {
        duration: "5m",
        cacheWritePrice: 5,
        writeChargeStatus: "required",
        notes: "Cache-read price not supplied."
      },
      {
        duration: "1h",
        cacheWritePrice: 8,
        writeChargeStatus: "required",
        notes: "Cache-read price not supplied."
      }
    ]
  },


  // =========================
  // GOOGLE GEMINI
  // =========================

  {
    id: "gemini-4-carbon",
    name: "gemini-4-carbon",
    provider: "Google",
    tier: "flagship",
    inputPrice: 4,
    outputPrice: 20,
    status: "active",
    caching: [
      {
        duration: "provider-managed",
        contextCachePrice: 0.20,
        notes: "Context caching price supplied; exact charge type needs verification."
      }
    ]
  },

  {
    id: "gemini-4-neon",
    name: "gemini-4-neon",
    provider: "Google",
    tier: "mid-tier",
    inputPrice: 3,
    outputPrice: 15,
    status: "active",
    caching: [
      {
        duration: "provider-managed",
        contextCachePrice: 0.15,
        notes: "Context caching price supplied; exact charge type needs verification."
      }
    ]
  },

  {
    id: "gemini-helium",
    name: "gemini-helium",
    provider: "Google",
    tier: "smallest",
    inputPrice: 1.50,
    outputPrice: 7.50,
    status: "active",
    caching: [
      {
        duration: "provider-managed",
        contextCachePrice: 0.075,
        notes: "Context caching price supplied; exact charge type needs verification."
      }
    ]
  },


  // =========================
  // MISTRAL
  // =========================

  {
    id: "Mistral Large 4",
    name: "Mistral Large 4",
    provider: "Mistral",
    tier: "flagship",
    inputPrice: 0.7,
    outputPrice: 2.1,
    status: "active",
    caching: [
      {
        cacheHitPrice: 0.07,
        writeChargeStatus: "unknown"
      }
    ]
  },

  {
    id: "Mistral Small 4",
    name: "Mistral Small 4",
    provider: "Mistral",
    tier: "mid-tier",
    inputPrice: 0.15,
    outputPrice: 0.6,
    status: "active"
  },

  {
    id: "Mistral 5 Flash",
    name: "Mistral 5 Flash",
    provider: "Mistral",
    tier: "mid-tier",
    inputPrice: 0.21,
    outputPrice: 0.6,
    status: "active",
    caching: [
      {
        cacheHitPrice: 0.025,
        writeChargeStatus: "unknown"
      }
    ]
  },

  {
    id: "Mistral 5 Nano",
    name: "Mistral 5 Nano",
    provider: "Mistral",
    tier: "smallest",
    inputPrice: 0.105,
    outputPrice: 0.3,
    status: "active",
    caching: [
      {
        cacheHitPrice: 0.0125,
        writeChargeStatus: "unknown"
      }
    ]
  },


  // =========================
  // DEEPSEEK
  // =========================

  {
    id: "DeepSeek-V4-Flash",
    name: "DeepSeek-V4-Flash",
    provider: "DeepSeek",
    tier: "smallest",
    inputPrice: 0.14,
    outputPrice: 0.28,
    status: "active"
  },

  {
    id: "DeepSeek-V4-Pro",
    name: "DeepSeek-V4-Pro",
    provider: "DeepSeek",
    tier: "flagship",
    inputPrice: 0.435,
    outputPrice: 0.87,
    status: "active"
  },


  // =========================
  // GROQ
  // =========================

  {
    id: "GLM 5.3",
    name: "GLM 5.3",
    provider: "Groq",
    tier: "smallest",
    inputPrice: 1.75,
    outputPrice: 5.50,
    status: "active",
    caching: [
      {
        duration: "provider-managed",
        contextCachePrice: 1.0,
        notes: "Context caching price supplied; exact charge type needs verification."
      }
    ]
  },

  {
    id: "Kimi K3",
    name: "Kimi K3",
    provider: "Groq",
    tier: "flagship",
    inputPrice: 3.75,
    outputPrice: 18.75,
    status: "active",
    caching: [
      {
        duration: "provider-managed",
        contextCachePrice: 0.30,
        notes: "Context caching price supplied; exact charge type needs verification."
      }
    ]
  },

  {
    id: "Ember-1",
    name: "Ember-1",
    provider: "Groq",
    tier: "mid-tier",
    inputPrice: 3,
    outputPrice: 15,
    status: "active",
    caching: [
      {
        duration: "provider-managed",
        contextCachePrice: 1.0,
        notes: "Context caching price supplied; exact charge type needs verification."
      }
    ]
  }

];