import axios from "axios";

const API_URL: string = "http://localhost:8080/api/v1/project-quote";
const SUBMIT_DETAILS_ENDPOINT: string = "/submit-details";
const APPLICATION_JSON: string = "application/json";
const SUBMIT_DETAILS_ERROR_MESSAGE: string =
  "Error submitting details. Please try again";
const SUBMIT_DETAILS_DEFAULT_ERROR_MESSAGE: string =
  "An unexpected error occurred while submitting details. Please try again later";

type PopupErrorProperties = {
  message: string;
  onClose: () => void;
};

export const PopupError: React.FC<PopupErrorProperties> = ({
  message,
  onClose,
}) => {
  if (!message) return null;
  return (
    <div className="popup-overlay" aria-live="assertive" role="alert">
      <div className="popup">
        <p>{message}</p>
        <button onClick={onClose} className="popup-close-button">
          Close
        </button>
      </div>
    </div>
  );
};

export const submitDetails = async (detailsRequestBody: any) => {
  try {
    const response = await axios.post(
      `${API_URL}${SUBMIT_DETAILS_ENDPOINT}`,
      detailsRequestBody,
      {
        headers: {
          "Content-Type": APPLICATION_JSON,
        },
      }
    );
    return response.data.message;
  } catch (error: any) {
    if (error.response && error.response.data && error.response.data.message) {
      console.error(SUBMIT_DETAILS_ERROR_MESSAGE, error.response.data.message);
      throw new Error(error.response.data.message);
    } else {
      console.error(SUBMIT_DETAILS_ERROR_MESSAGE, error.message);
      throw new Error(SUBMIT_DETAILS_DEFAULT_ERROR_MESSAGE);
    }
  }
};
