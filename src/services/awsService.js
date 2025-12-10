import { CostExplorerClient, GetCostAndUsageCommand } from "@aws-sdk/client-cost-explorer";
import logger from "../utils/logger.js";

const region = process.env.AWS_REGION || "us-east-1";
const client = new CostExplorerClient({ region });

export async function getCosts({ start, end, granularity = "DAILY" }) {
  const cmd = new GetCostAndUsageCommand({
    TimePeriod: { Start: start, End: end },
    Granularity: granularity,
    Metrics: ["UnblendedCost"],
  });

  logger.info(`AWS GetCostAndUsage: ${start} -> ${end} (${granularity})`);
  const resp = await client.send(cmd);

  const data = (resp.ResultsByTime || []).map((r) => ({
    date: r.TimePeriod.Start,
    cost: parseFloat(r.Total?.UnblendedCost?.Amount || "0"),
  }));

  return data;
}

export default { getCosts };
