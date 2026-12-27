    "use client"

import { useState,useEffect} from "react";
import { Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import {calculateWorkloadCost} from '@/library/costCalculator'
import { modelPricing } from "@/data/modelPrice";

// import Result from "@/components/results/page"




export type Workload = {
  id: number;
  provider: string;
  model: string;
  requestsPerMonth: string;
  inputTokens: string;
  outputTokens: string;
  taskType: string;
  qualityRequirement: string;
  repeatedPrefixShare: string;
  batchEligibleShare: string;
  status:string
};

const modelOptions: Record<string, string[]> = {
  OpenAI: ["gpt-4o-mini","gpt-5.4","gpt-5.4-mini","gpt-5.2","gpt-5.6-luna","gpt-5.6-terra","gpt-6.1-terra","gpt-6-luna"],
  Anthropic: ["Claude Haiku 4.5", "Claude Sonnet 4.5", "Claude Sonnet 5.5","Claude Sonnet 5.6","Claude Opus 5.6"],
  Google: ["gemini-4-carbon", "gemini-4-neon","gemini-helium"],
  Mistral: ["Mistral Large 4", "Mistral Small 4","Mistral 5 Flash","Mistral 5 Nano"],
  DeepSeek: ["DeepSeek-V4-Flash","DeepSeek-V4-Pro"],
  Groq: ["GLM 5.3","Kimi K3","Ember-1"],
};
// 2. Create an empty workload
const createWorkload = (id: number): Workload => ({
  id,
  provider: "",
  model: "",
  requestsPerMonth: "",
  inputTokens: "",
  outputTokens: "",
  taskType: "",
  qualityRequirement: "",
  repeatedPrefixShare: "",
  batchEligibleShare: "",
  status:""
});


type WorkloadFormProps={
  initialWorkloads?:Workload[];
};

export default function WorkloadForm({initialWorkloads,}:WorkloadFormProps) {
  const rout=useRouter();
   
  
  
  // 3. Store multiple workloads in an array
  const [workloads, setWorkloads] = useState<Workload[]>(()=>(
    initialWorkloads?.length?initialWorkloads:[createWorkload(1)]
  ));
  const [isload,setIsload]=useState(false);

  

  // 4. Update an individual field
  const handleChange = (
    id: number,
    field: keyof Workload,
    value: string
  ) => {
    setWorkloads((previousWorkloads) =>
      previousWorkloads.map((workload) =>
        workload.id === id
          ? { ...workload, [field]: value }
          : workload
      )
    );
  }

  // 5. Add another workload
  const addWorkload = () => {
    setWorkloads((previousWorkloads) => [
      ...previousWorkloads,
      createWorkload(Date.now()),
    ]);
    console.log(addWorkload)
  };

  // 6. Remove a workload
  const removeWorkload = (id: number) => {
    setWorkloads((previousWorkloads) =>
      previousWorkloads.filter(
        (workload) => workload.id !== id
      )
    );
  };
//  useEffect for load localStorage
useEffect(() => {
  if (initialWorkloads?.length) {
    //eslint-disable-next-line react-hooks/set-state-in-effect
    setWorkloads(initialWorkloads);
    setIsload(true);
    return;
  }

  const saveData = localStorage.getItem("workloads");

  if (saveData) {
    try {
      const parsedData: Workload[] = JSON.parse(saveData);
      setWorkloads(parsedData);
    } catch {
      localStorage.removeItem("workloads");
    }
  }

  setIsload(true);
}, [initialWorkloads]);

  useEffect(()=>{
    if(isload){
      localStorage.setItem('workloads',JSON.stringify(workloads))
    }
  },[workloads,isload])


  const isvalidPercentage=(value:string)=>{
    const num=Number(value)
    return(
      value.trim() !== '' &&
      Number.isFinite(num) && 
      num>=0 && num<=100
    )
  }

  const validateWorkload = (workload: Workload) => {
  if (!workload.provider) {
    return "Please select a provider.";
  }

  if (!workload.model) {
    return "Please select a model.";
  }

  if (Number(workload.requestsPerMonth) <= 0) {
    return "Requests per month must be greater than zero.";
  }

  if (!isvalidPercentage(workload.repeatedPrefixShare)) {
    return "Repeated prefix share must be between 0 and 100.";
  }

  if (!isvalidPercentage(workload.batchEligibleShare)) {
    return "Batch eligible share must be between 0 and 100.";
  }

  return "";
};

  // 7. Submit the form
  const handleSubmit = (e:React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
  

    console.log("Submitted workloads:", workloads);
    const error=workloads.map(validateWorkload).find((mess)=> mess !== "");
    if(error){
      alert(error);
      return;
    }
    try {
    const results = workloads.map((workload) => {
      // const pricing =modelPricing.find((model)=>model.name === workload.model);
      // console.log("Pricing is here-", pricing)

      console.log("Selected model:", workload.model);

// console.log(
//   pricing models:",
//   modelPricing.map((model) => model.name)
// );

const pricing = modelPricing.find(
  (model) => model.name.trim().toLowerCase() ===
    workload.model.trim().toLowerCase()
);

console.log("Matched pricing:", pricing);

      if (!pricing) {
        throw new Error(`Pricing not found for ${workload.model}`);
      }
      const cost = calculateWorkloadCost({
        requestsPerMonth: Number(workload.requestsPerMonth),
        inputTokens: Number(workload.inputTokens),
        outputTokens: Number(workload.outputTokens),
        inputPrice: pricing.inputPrice,
        outputPrice: pricing.outputPrice,
        status:pricing.status
      });
          return {
        ...workload,
        ...cost,
      repeatedPrefixShare:Number(workload.repeatedPrefixShare),
    batchEligibleShare:Number(workload.batchEligibleShare)};
      }

  );
    console.log("Result",results)

    localStorage.setItem("calculateResults",JSON.stringify(results));
 

    rout.push("/results");

  } catch (error) {
    alert(
      error instanceof Error
        ? error.message
        : "Something went wrong"
    );
  }
};
  
  

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-4xl mx-auto flex flex-col gap-8"
    >
      {/* AI description */}
      {/* Plain-English AI Intake */}
{/* <div className="border border-violet-500/40 rounded-2xl p-6 flex flex-col gap-4">

  <div>
    <h2 className="text-2xl font-semibold">
      Describe Your AI Workload
    </h2>

    <p className="text-sm text-gray-400 mt-2">
      Describe how your application uses AI in your own words.
      Our AI will extract the workload details for you.
    </p>
  </div>

  <textarea
    rows={5}
    placeholder="Example: I run a customer support chatbot that receives 50,000 requests per month. Each request uses around 1,000 input tokens and generates 300 output tokens. I need good-quality responses."
    className="w-full bg-slate-900 border border-gray-700 rounded-lg p-4 outline-none focus:border-violet-500 resize-y"
  />

  <button
  onClick={handleAnalyze}
    type="button"
    disabled={!description.trim() ||loading}
    className="bg-violet-600 hover:bg-red-700 rounded-xl p-3 font-semibold text-white"
  >
    Analyze with AI
  </button>

  <p className="text-xs text-gray-400">
    AI-extracted information will be shown for your review
    before any cost calculation.
  </p>

</div> */}


      {workloads.map((workload, index) => {

        const availableModels=modelOptions[workload.provider]??[];
        
      
      return(
        
        <div
          key={workload.id}
          className="border border-gray-700 rounded-2xl p-6 flex flex-col gap-5"
        >

          {/* Workload heading */}
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold">
              Workload {index + 1}
            </h2>

            {workloads.length > 1 && (
              <button
                type="button"
                onClick={() => removeWorkload(workload.id)}
                className="text-red-400 flex items-center gap-2"
                // aria-label={Remove workload ${index + 1}}
              >
                <Trash2 size={18} />
                Remove
              </button>
            )}
          </div>

          {/* Provider */}
          <div className="flex flex-col gap-2">
            <label>Current Provider</label>

            <select
              required
              value={workload.provider}
              onChange={(e) =>{
                handleChange(
                  workload.id,
                  "provider",
                  e.target.value
                );
                handleChange(
                  workload.id,
                  "model",
                  ""
                )
                }

              }
              className="bg-slate-900 border border-gray-700 rounded-lg p-3"
            >
              <option value="">Select provider</option>
              <option value="OpenAI">OpenAI</option>
              <option value="Anthropic">Anthropic</option>
              <option value="Google">Google</option>
              <option value="Mistral">Mistral</option>
              <option value="DeepSeek">DeepSeek</option>
              <option value="Groq">Groq</option>
             
            </select>
          </div>

          {/* Model */}
          <div className="flex flex-col gap-2">
            <label>Current Model</label>

            
            <select className="bg-slate-900 border border-gray-700 rounded-lg p-3"
                 value={workload.model}
                onChange={(e) =>
               handleChange(workload.id, "model", e.target.value)
                     } >
  <option value="">Select model</option>

  {availableModels.map((model) => (
    <option key={model} value={model}>
      {model}
    </option>
  ))}
</select>
          </div>

          {/* Request volume */}
          <div className="flex flex-col gap-2">
            <label>Requests per Month</label>

            <input
              required
              type="number"
              min="1"
              step='1'
              value={workload.requestsPerMonth}
              onChange={(e) =>
                handleChange(
                  workload.id,
                  "requestsPerMonth",
                  e.target.value
                )
              }
              placeholder="e.g. 40000"
              className="bg-slate-900 border border-gray-700 rounded-lg p-3"
            />
          </div>

          {/* Token information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div className="flex flex-col gap-2">
              <label>Average Input Tokens</label>

              <input
                required
                type="number"
                min="0"
                step='1'
                value={workload.inputTokens}
                onChange={(e) =>
                  handleChange(
                    workload.id,
                    "inputTokens",
                    e.target.value
                  )
                }
                placeholder="e.g. 2000"
                className="bg-slate-900 border border-gray-700 rounded-lg p-3"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label>Average Output Tokens</label>

              <input
                required
                type="number"
                min="0"
                value={workload.outputTokens}
                onChange={(e) =>
                  handleChange(
                    workload.id,
                    "outputTokens",
                    e.target.value
                  )
                }
                placeholder="e.g. 500"
                className="bg-slate-900 border border-gray-700 rounded-lg p-3"
              />
            </div>

          </div>

          {/* Task type */}
          <div className="flex flex-col gap-2">
            <label>Task Type</label>

            <select
              required
              value={workload.taskType}
              onChange={(e) =>
                handleChange(
                  workload.id,
                  "taskType",
                  e.target.value
                )
              }
              className="bg-slate-900 border border-gray-700 rounded-lg p-3"
            >
              <option value="">Select task type</option>
              <option value="chat">Chat</option>
              <option value="classification">
                Classification / Extraction
                  </option>
              <option value="summarization">
                Summarization
              </option>
              <option value="code">
                Code Generation
              </option>
              <option value="rag">RAG / Q&A</option>
              <option value="agentic">
                Agentic / Multi-step
              </option>
            </select>
          </div>

          {/* Quality requirement */}
          <div className="flex flex-col gap-2">
            <label>Quality Requirement</label>

            <select
              required
              value={workload.qualityRequirement}
              onChange={(e) =>
                handleChange(
                  workload.id,
                  "qualityRequirement",
                  e.target.value
                )
              }
              className="bg-slate-900 border border-gray-700 rounded-lg p-3"
            >
              <option value="">Select quality requirement</option>
              <option value="frontier">
                Must stay frontier
              </option>
              <option value="good-enough">
                Good enough is fine
              </option>
              <option value="cheapest">
                Cheapest that works
              </option>
            </select>
          </div>

          {/* Repeated prefix percentage */}
          <div className="flex flex-col gap-2">
            <label>
              Repeated Input Prefix Share (%)
            </label>

            <input
              required
              type="number"
              min="0"
              max="100"
              step='any'
              value={workload.repeatedPrefixShare}
              onChange={(e) =>
                handleChange(
                  workload.id,
                  "repeatedPrefixShare",
                  e.target.value
                )
              }
              placeholder="e.g. 40"
              className="bg-slate-900 border border-gray-700 rounded-lg p-3"
            />

            <p className="text-sm text-gray-400">
              Percentage of input tokens repeated across requests.
            </p>
          </div>

          {/* Batch percentage */}
          <div className="flex flex-col gap-2">
            <label>
              Requests That Can Wait 24 Hours (%)
            </label>

            <input
              required
              type="number"
              min="0"
              max="100"
              step='1'
              value={workload.batchEligibleShare}
              onChange={(e) =>
                handleChange(
                  workload.id,
                  "batchEligibleShare",
                  e.target.value
                )
              }
              placeholder="e.g. 20"
              className="bg-slate-900 border border-gray-700 rounded-lg p-3"
            />
          </div>

        </div>
      )
    })}

      {/* ends here */}
       {/* Add another workload */}
      <button
        type="button"
        onClick={addWorkload}
        className="border border-dashed border-violet-500 rounded-xl p-4 flex items-center justify-center gap-2 text-violet-400 hover:bg-violet-500/10"
      >
        <Plus size={20} />
        Add Another Workload
      </button>

      {/* Calculate button */}
      <button
        type="submit"
        className="bg-violet-600 hover:bg-violet-700 rounded-xl p-4 font-semibold text-white"
      >
        Calculate My Savings
      </button>

    </form>
  );
  
}

 


