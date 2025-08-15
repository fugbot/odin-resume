import { useState } from "react";
import { GeneralForm, EducationForm, JobExpForm } from "./components/Form";
import ResumeDisplay from "./components/ResumeDisplay";
import "./styles/App.css";
import "./styles/Form.css";
import "./styles/ResumeDisplay.css";

type GeneralData = {
  // define the properties of your general data here
  // e.g. name: string;
  [key: string]: any;
};

type EducationEntry = {
  id: string;
  // add other properties as needed
  [key: string]: any;
};

type JobEntry = {
  id: string;
  // add other properties as needed
  [key: string]: any;
};

type ResumeData = {
  general: GeneralData | null;
  education: EducationEntry[];
  job: JobEntry[];
};

function App() {
  const [resumeData, setResumeData] = useState<ResumeData>({
    general: null,
    education: [],
    job: [],
  });

  const handleGeneralSubmit = (data: GeneralData) => {
    setResumeData((prev) => ({ ...prev, general: data }));
  };

  const handleEducationSubmit = (data: EducationEntry | EducationEntry[]) => {
    setResumeData((prev) => {
      if (Array.isArray(data)) {
        //data is array, which came from "submit all" button
        //handles submit all case
        return { ...prev, education: data }; //replaces all education entries with what is currently in the form
      } else {
        //handle single entry case
        //check if entry exists already
        const existingEntryIndex = prev.education.findIndex(
          (entry) => entry.id === data.id
        ); //array index

        if (existingEntryIndex !== -1) {
          //update existing entry
          const updatedEducationEntries = [...prev.education]; //copy array
          updatedEducationEntries[existingEntryIndex] = data; //replace entry at found index with new data
          return { ...prev, education: updatedEducationEntries };
        } else {
          //add new entry
          return { ...prev, education: [...prev.education, data] }; //"data" adds new entry to end of existing education entries
        }
      }
    });
  };

  const handleJobExpSubmit = (data: JobEntry | JobEntry[]) => {
    setResumeData((prev) => {
      if (Array.isArray(data)) {
        //data is array, which came from "submit all" button
        //handles submit all case
        return { ...prev, job: data }; //replaces all job entries with what is currently in the form
      } else {
        //handle single entry case
        //check if entry exists already
        const existingEntryIndex = prev.job.findIndex(
          (entry) => entry.id === data.id
        ); //array index

        if (existingEntryIndex !== -1) {
          //update existing entry
          const updatedJobEntries = [...prev.job]; //copy array
          updatedJobEntries[existingEntryIndex] = data; //replace entry at found index with new data
          return { ...prev, job: updatedJobEntries };
        } else {
          //add new entry
          return { ...prev, job: [...prev.job, data] }; //"data" adds new entry to end of existing education entries
        }
      }
    });
  };

  return (
    <div className="app-container">
      <div className="form-container">
        <GeneralForm onSubmitData={handleGeneralSubmit}></GeneralForm>
        <EducationForm onSubmitData={handleEducationSubmit}></EducationForm>
        <JobExpForm onSubmitData={handleJobExpSubmit}></JobExpForm>
      </div>

      <div className="display-container">
        {(resumeData.general ||
          resumeData.education.length > 0 ||
          resumeData.job.length > 0) && (
          <ResumeDisplay data={resumeData}></ResumeDisplay>
        )}
      </div>
    </div>
  );
}

export default App;
