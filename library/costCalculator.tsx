// import { modelPricing } from "@/data/modelPrice";
// import React from 'react'

type CostInput = {
  requestsPerMonth: number;
  inputTokens: number;
  outputTokens: number;
  inputPrice: number;
  outputPrice: number;
  status:string
};

export function calculateWorkloadCost(data: CostInput) {
  const totalInputTokens =
    data.requestsPerMonth * data.inputTokens;

  const totalOutputTokens =
    data.requestsPerMonth * data.outputTokens;

  const inputCost =
    (totalInputTokens * data.inputPrice) / 1_000_000;

  const outputCost =
    (totalOutputTokens * data.outputPrice) / 1_000_000;

  const totalCost = inputCost + outputCost;

  return {
    totalInputTokens,
    totalOutputTokens,
    inputCost,
    outputCost,
    totalCost,
    status
  };
}

// const result= calculateWorkloadCost({
//    requestsPerMonth: 40000,
//   inputTokens: 2000,
//   outputTokens: 500,
//   inputPrice: 2,
//   outputPrice: 8,
// })
// if(result){
//   console.log(result);

// }



 
