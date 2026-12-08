import { tool } from "@langchain/core/tools";
import { z } from "zod";
import { lookupUniversityInfo } from "./data.js";

export const getUniversityInformation = tool(
  async ({ topic }) => {
    console.log(`[tool executed] get_university_information topic="${topic}"`);
    return JSON.stringify(lookupUniversityInfo(topic));
  },
  {
    name: "get_university_information",
    description:
      "Look up official university information for ONE topic: attendance, examination, fees, library, assignments or scholarship. Call once per topic.",
    schema: z.object({
      topic: z.string().describe("Single topic keyword, e.g. 'fees' or 'library'"),
    }),
  }
);
