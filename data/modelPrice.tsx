 type modelPricing={
  inputPrice:number,
  outputPrice:number
 }
 
 export const modelPricing :Record<string, modelPricing>={
  'GPT-4.1':{
    inputPrice:2,
    outputPrice:8
  },
  "GPT-4.1 mini":{
    inputPrice:0.4,
    outputPrice:1.6,
  }
 }