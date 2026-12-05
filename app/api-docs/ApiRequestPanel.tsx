import { Dispatch, SetStateAction } from "react";
import { PublicEndpoint } from "../../lib/public-api";
import RequestParameters from "./RequestParameters";
import RequestConsole from "./RequestConsole";

export interface ApiRequestPanelProps {
  endpoint: PublicEndpoint;
  values: Record<string, string>;
  onValuesChange: Dispatch<SetStateAction<Record<string, string>>>;
  requestUrl: string;
  result: string;
  status: number | null;
  duration: number | null;
  error: string;
  loading: boolean;
  missingRequired: boolean;
  onSend: () => void;
}

export default function ApiRequestPanel(props: ApiRequestPanelProps) {
  return (
    <div className="min-w-0 space-y-6">
      <RequestParameters endpoint={props.endpoint} values={props.values} onValuesChange={props.onValuesChange} />
      <RequestConsole {...props} />
    </div>
  );
}
