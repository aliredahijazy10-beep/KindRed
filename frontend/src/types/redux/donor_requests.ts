import type {
  donorRequestsFiltersType,
  donorRequestType,
  responseStatusType,
} from "../apis/requests/donor_requests";

type donorRequestsInitialState = {
  loading: boolean;
  error: string | null;
  requests: donorRequestType[];
  cities: string[];
  filters: donorRequestsFiltersType;
};

type updateMyResponsePayloadType = {
  request_id: number;
  my_response: responseStatusType;
};

export type { donorRequestsInitialState, updateMyResponsePayloadType };
