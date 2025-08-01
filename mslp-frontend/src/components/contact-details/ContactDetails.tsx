import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { submitDetails, PopupError } from "../ComponentsService";
import "./ContactDetails.css";

const FIRST_SERVICE_OPTION: string = "Development";
const SECOND_SERVICE_OPTION: string = "Web Design";
const THIRD_SERVICE_OPTION: string = "Marketing";
const FOURTH_SERVICE_OPTION: string = "Other";
const FIRST_BUDGET_OPTION: string = "$5.000 - $10.000";
const SECOND_BUDGET_OPTION: string = "$10.000 - $20.000";
const THIRD_BUDGET_OPTION: string = "$20.000 - $50.000";
const FOURTH_BUDGET_OPTION: string = "$50.000 +";
const ERROR_MESSAGE_FOR_EMPTY_DATA: string =
  "All Fields Are Required To Be Fulfilled";
const ERROR_MESSAGE_FOR_INVALID_NAME: string =
  "Please provide us with your full name. Also, your name must start with a capital letter and can contain only letters and hyphens";
const ERROR_MESSAGE_FOR_INVALID_EMAIL: string =
  "Email address must be in a valid format";
const ERROR_MESSAGE_FOR_INVALID_PHONE_NUMBER: string =
  "Phone number must be in a valid format";
const ERROR_MESSAGE_FOR_INVALID_COMPANY_NAME: string =
  "Company name must start with a capital letter and be at least 3 characters long";
const ERROR_MESSAGE_FOR_EMPTY_SERVICE: string =
  "Company service must not be empty";
const ERROR_MESSAGE_FOR_INVALID_COMPANY_SERVICE: string =
  "Company service must start with a capital letter and can contain only letters and spaces";
const ERROR_MESSAGE_FOR_EMPTY_BUDGET: string =
  "Company budget must not be empty";
const ERROR_MESSAGE_FOR_INVALID_COMPANY_BUDGET: string =
  "Company budget must be one of the predefined options";
const EMPTY_ERROR_MESSAGE: string = "";
const EMPTY_STRING: string = "";
const DELAY_BEFORE_AUTOMATICALLY_CLOSE_POPUP_ERROR_IN_SECONDS: number =
  10 * 1000;
const DASHBOARD_URL: string = "/dashboard";
const DEFAULT_MESSAGE_FOR_UNEXPECTED_ERROR: string =
  "An Unexpected Error Occurred. Please Restart Your Browser And Try Again";

const SERVICE_OPTIONS = [
  FIRST_SERVICE_OPTION,
  SECOND_SERVICE_OPTION,
  THIRD_SERVICE_OPTION,
  FOURTH_SERVICE_OPTION,
];

const BUDGET_OPTIONS = [
  FIRST_BUDGET_OPTION,
  SECOND_BUDGET_OPTION,
  THIRD_BUDGET_OPTION,
  FOURTH_BUDGET_OPTION,
];

const ContactDetails = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    companyName: "",
    companyService: "",
    companyBudget: "",
    customService: "",
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const isValidName = (name: string) =>
    /^([A-Z][a-zA-Z-]*\s){1,}[A-Z][a-zA-Z-]*$/.test(name.trim());

  const isValidEmail = (email: string) =>
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);

  const isValidPhoneNumber = (phoneNumber: string) =>
    /^\+?[0-9. ()-]{7,20}$/.test(phoneNumber);

  const isValidCompanyName = (companyName: string) =>
    /^[A-Z][a-zA-Z0-9 ]{2,}$/.test(companyName);

  const isValidCustomService = (service: string) =>
    /^[A-Z][a-zA-Z\s-]*$/.test(service.trim());

  const isValidCompanyService = (companyService: string) =>
    SERVICE_OPTIONS.includes(companyService);

  const isValidCompanyBudget = (companyBudget: string) =>
    BUDGET_OPTIONS.includes(companyBudget);

  const validateCurrentStep = () => {
    if (step === 1) {
      const { name, email, phoneNumber, companyName } = formData;
      if (!name || !email || !phoneNumber || !companyName) {
        return ERROR_MESSAGE_FOR_EMPTY_DATA;
      }
      if (!isValidName(name)) {
        return ERROR_MESSAGE_FOR_INVALID_NAME;
      }
      if (!isValidEmail(email)) {
        return ERROR_MESSAGE_FOR_INVALID_EMAIL;
      }
      if (!isValidPhoneNumber(phoneNumber)) {
        return ERROR_MESSAGE_FOR_INVALID_PHONE_NUMBER;
      }
      if (!isValidCompanyName(companyName)) {
        return ERROR_MESSAGE_FOR_INVALID_COMPANY_NAME;
      }
    }
    if (step === 2) {
      if (!formData.companyService) {
        return ERROR_MESSAGE_FOR_EMPTY_SERVICE;
      }
      if (
        formData.companyService === FOURTH_SERVICE_OPTION &&
        !formData.customService
      ) {
        return ERROR_MESSAGE_FOR_EMPTY_SERVICE;
      }
      if (
        formData.companyService === FOURTH_SERVICE_OPTION &&
        !isValidCustomService(formData.customService)
      ) {
        return ERROR_MESSAGE_FOR_INVALID_COMPANY_SERVICE;
      }
      if (
        formData.companyService !== FOURTH_SERVICE_OPTION &&
        !isValidCompanyService(formData.companyService)
      ) {
        return ERROR_MESSAGE_FOR_INVALID_COMPANY_SERVICE;
      }
    }
    if (step === 3) {
      if (!formData.companyBudget) {
        return ERROR_MESSAGE_FOR_EMPTY_BUDGET;
      }
      if (!isValidCompanyBudget(formData.companyBudget)) {
        return ERROR_MESSAGE_FOR_INVALID_COMPANY_BUDGET;
      }
    }
    return null;
  };

  const resetFormData = () => {
    setFormData((prevData) => ({
      ...prevData,
      name: "",
      email: "",
      phoneNumber: "",
      companyName: "",
    }));
  };

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target;
    setError(EMPTY_ERROR_MESSAGE);
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleServiceChange = (value: string) => {
    setError(EMPTY_ERROR_MESSAGE);
    setFormData((prevData) => ({
      ...prevData,
      companyService: value,
      customService:
        value === FOURTH_SERVICE_OPTION ? prevData.customService : EMPTY_STRING,
    }));
  };

  const handleNextStep = () => {
    const errorMessage = validateCurrentStep();
    if (errorMessage) {
      setError(errorMessage);
      if (step === 1) {
        resetFormData();
      }
      return;
    }
    setStep((step) => step + 1);
  };

  const handlePreviousStep = () => setStep((step) => step - 1);

  useEffect(() => {
    if (error) {
      const timer = setTimeout(
        () => setError(EMPTY_ERROR_MESSAGE),
        DELAY_BEFORE_AUTOMATICALLY_CLOSE_POPUP_ERROR_IN_SECONDS
      );
      return () => clearTimeout(timer);
    }
  }, [error]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (isLoading) return;
    setError(EMPTY_ERROR_MESSAGE);
    setIsLoading(true);
    try {
      for (let currentStep = 1; currentStep <= 3; currentStep++) {
        setStep(currentStep);
        const errorMessage = validateCurrentStep();
        if (errorMessage) {
          setError(errorMessage);
          setIsLoading(false);
          return;
        }
      }
      const detailsRequestBody = {
        name: formData.name,
        email: formData.email,
        phoneNumber: formData.phoneNumber,
        companyName: formData.companyName,
        companyService:
          formData.companyService === FOURTH_SERVICE_OPTION
            ? formData.customService
            : formData.companyService,
        companyBudget: formData.companyBudget,
      };
      await submitDetails(detailsRequestBody);
      resetFormData();
      navigate(DASHBOARD_URL);
    } catch (error: any) {
      setError(error.message || DEFAULT_MESSAGE_FOR_UNEXPECTED_ERROR);
      resetFormData();
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="details-wrapper">
      <h1>Request a Project Quote</h1>
      <p>
        Please fill out the form below to get a personalized quote for your
        project
      </p>
      <div className="steps-container">
        <form onSubmit={handleSubmit}>
          {step === 1 && (
            <div>
              <h2>Step 1: Your Details</h2>
              <label>
                Name:
                <input
                  type="text"
                  name="name"
                  placeholder="John Conner"
                  value={formData.name}
                  onChange={handleChange}
                  autoComplete="off"
                  required
                />
              </label>
              <label>
                Email:
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="off"
                  required
                />
              </label>
              <label>
                Phone Number:
                <input
                  type="tel"
                  name="phoneNumber"
                  placeholder="(123) 456-7890"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  autoComplete="off"
                  required
                />
              </label>
              <label>
                Company Name:
                <input
                  type="text"
                  name="companyName"
                  placeholder="Company Name"
                  value={formData.companyName}
                  onChange={handleChange}
                  autoComplete="off"
                  required
                />
              </label>
              <div className="step-buttons">
                <button type="button" onClick={handleNextStep}>
                  Next Step
                </button>
              </div>
            </div>
          )}
          {step === 2 && (
            <div>
              <h2>Step 2: What Service Do You Need?</h2>
              <div className="service-options">
                {SERVICE_OPTIONS.map((option) => (
                  <label
                    key={option}
                    style={{ display: "block", marginBottom: 8 }}
                  >
                    <input
                      type="radio"
                      name="companyService"
                      value={option}
                      checked={formData.companyService === option}
                      onChange={() => handleServiceChange(option)}
                    />
                    {option}
                  </label>
                ))}
              </div>
              {formData.companyService === FOURTH_SERVICE_OPTION && (
                <label>
                  Please specify:
                  <input
                    type="text"
                    name="customService"
                    placeholder="Your Specific Service"
                    value={formData.customService}
                    onChange={handleChange}
                    autoComplete="off"
                    required={formData.companyService === FOURTH_SERVICE_OPTION}
                  />
                </label>
              )}
              <div className="step-buttons">
                <button type="button" onClick={handlePreviousStep}>
                  Previous Step
                </button>
                <button type="button" onClick={handleNextStep}>
                  Next Step
                </button>
              </div>
            </div>
          )}
          {step === 3 && (
            <div>
              <h2>Step 3: Select Your Budget</h2>
              <div className="budget-options">
                {BUDGET_OPTIONS.map((option) => (
                  <label
                    key={option}
                    style={{ display: "block", marginBottom: 8 }}
                  >
                    <input
                      type="radio"
                      name="companyBudget"
                      value={option}
                      checked={formData.companyBudget === option}
                      onChange={handleChange}
                    />
                    {option}
                  </label>
                ))}
              </div>
              <div className="step-buttons">
                <button type="button" onClick={handlePreviousStep}>
                  Previous Step
                </button>
                <button type="button" onClick={handleNextStep}>
                  Next Step
                </button>
              </div>
            </div>
          )}
          {step === 4 && (
            <div>
              <h2>Step 4: Review & Submit</h2>
              <p>You are all set and ready to submit</p>
              <div className="step-buttons">
                <button type="button" onClick={handlePreviousStep}>
                  Previous Step
                </button>
                <button type="submit" disabled={isLoading}>
                  {isLoading ? "Submitting..." : "Submit"}
                </button>
              </div>
            </div>
          )}
        </form>
        <PopupError
          message={error}
          onClose={() => setError(EMPTY_ERROR_MESSAGE)}
        />
      </div>
    </div>
  );
};

export default ContactDetails;
