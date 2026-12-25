 type ModelPricing={
  id:string,
  name:string,
  provider:string,
  inputPrice:number,
  outputPrice:number,
 
  status:"active" | "deprecated";
 }
 
 export const modelPricing :ModelPricing[]=
  [
    {
      id:"gpt-4o-mini",
      name:"gpt-4o-mini",
      provider:"OpenAI",
      inputPrice:0.15,
      outputPrice:0.60,
      status:"deprecated"
    },
    {
      id:"gpt-5.4",
      name:"gpt-5.4",
      provider:"OpenAI",
      inputPrice:2.5,
      outputPrice:15,
      status:"active"
    },
    {
      id:"gpt-5.4-mini",
      name:"gpt-5.4-mini",
      provider:"OpenAI",
      inputPrice:0.75,
      outputPrice:4.50,
      status:"active"
    },
     
    {
      id:"gpt-5.2",
      name:"gpt-5.2",
      provider:"OpenAI",
      inputPrice:1.75,
      outputPrice:14,
      status:"active"
    },
    {
      id:"gpt-5.6-luna",
      name:"gpt-5.6-luna",
      provider:"OpenAI",
      inputPrice:0.20,
      outputPrice:1.20,
      status:"active"
    },
    {
      id:"gpt-5.6-terra",
      name:"gpt-5.6-terra",
      provider:"OpenAI",
      inputPrice:2,
      outputPrice:12,
      status:"active"
    },
    {
      id:"gpt-6-luna",
      name:"gpt-6-luna",
      provider:"OpenAI",
      inputPrice:0.10,
      outputPrice:0.50,
      status:"active"
    },
    {
      id:"gpt-6.1-terra",
      name:"gpt-6.1-terra",
      provider:"OpenAI",
      inputPrice:1,
      outputPrice:5,
      status:"active"
    },
    // Antropic

    {
      id:"Claude Haiku 4.5",
      name:"Claude Haiku 4.5",
      provider:"Anthropic",
      inputPrice:1,
      outputPrice:5,
      status:"active"
    },
     {
      id:"Claude Sonnet 4.5",
      name:"Claude Sonnet 4.5",
      provider:"Anthropic",
      inputPrice:3,
      outputPrice:15,
      status:"deprecated"
    },
    {
      id:"Claude Sonnet 5.5",
      name:"Claude Sonnet 5.5",
      provider:"Anthropic",
      inputPrice:2,
      outputPrice:10,
      status:"active"
    },
    {
      id:"Claude Sonnet 5.6",
      name:"Claude Sonnet 5.6",
      provider:"Anthropic",
      inputPrice:2,
      outputPrice:10,
      status:"active"
    },
    {
      id:"Claude Opus 5.6",
      name:"Claude Opus 5.6",
      provider:"Anthropic",
      inputPrice:4,
      outputPrice:20,
      status:"active"
    },
    // Google

  {
      id:"gemini-4-carbon",
      name:"gemini-4-carbon",
      provider:"Google",
      inputPrice:4,
      outputPrice:20,
      status:"active"
    },
    {
      id:"gemini-4-neon",
      name:"gemini-4-neon",
      provider:"Google",
      inputPrice:3,
      outputPrice:15,
      status:"active"
    },
    {
      id:"gemini-helium",
      name:"gemini-helium",
      provider:"Google",
      inputPrice:1.50,
      outputPrice:7.50,
      status:"active"
    },
    // Mistral
    {
      id:"Mistral Large 4",
      name:"Mistral Large 4",
      provider:"Mistral",
      inputPrice:0.7,
      outputPrice:2.1,
      status:"active"
    },
    {
      id:"Mistral Small 4",
      name:"Mistral Small 4",
      provider:"Mistral",
      inputPrice:0.15,
      outputPrice:0.6,
      status:"active"
    },
     {
      id:"Mistral 5 Flash",
      name:"Mistral 5 Flash",
      provider:"Mistral",
      inputPrice:0.21,
      outputPrice:0.6,
      status:"active"
    },
    {
      id:"Mistral 5 Nano",
      name:"Mistral 5 Nano",
      provider:"Mistral",
      inputPrice:0.105,
      outputPrice:0.3,
      status:"active"
    },
    // Deepsick
    {
      id:"DeepSeek-V4-Flash",
      name:"DeepSeek-V4-Flash",
      provider:"DeepSeek",
      inputPrice:0.14,
      outputPrice:0.28,
      status:"active"
    },
     {
      id:"DeepSeek-V4-Pro",
      name:"DeepSeek-V4-Pro",
      provider:"DeepSeek",
      inputPrice:0.435,
      outputPrice:0.87,
      status:"active"
    },
    // Groq
    {
      id:"GLM 5.3",
      name:"GLM 5.3",
      provider:"Groq",
      inputPrice:1.75,
      outputPrice:5.50,
      status:"active"
    },
    {
      id:"Kimi K3",
      name:"Kimi K3",
      provider:"Groq",
      inputPrice:3.75,
      outputPrice:18.75,
      status:"active"
    },
    {
      id:"Ember-1",
      name:"Ember-1",
      provider:"Groq",
      inputPrice:3,
      outputPrice:15,
      status:"active"
    }

  ]

  
 