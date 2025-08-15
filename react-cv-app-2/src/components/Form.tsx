import { useState } from "react";

type GeneralFormProps = {
  onSubmitData: (formData: {
    name: string;
    email: string;
    phone: string;
  }) => void;
};

type EducationFormProps = {
  onSubmitData: (
    formData:
      | { id: string; school: string; title: string; eduDate: string }
      | Array<{ id: string; school: string; title: string; eduDate: string }>
  ) => void;
};

type JobFormProps = {
  onSubmitData: (
    formData:
      | {
          id: string;
          company: string;
          position: string;
          description: string;
          jobDate: string;
        }
      | Array<{
          id: string;
          company: string;
          position: string;
          description: string;
          jobDate: string;
        }>
  ) => void;
};

export function GeneralForm({ onSubmitData }: GeneralFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const formData = { name, email, phone };
    onSubmitData(formData); //this function is setSubmittedData function from App - calling it stores submitted data in App's state
    //setFormData({})//get whatever is written in the form's values
  }
  return (
    <div className="general-form forms">
      <form onSubmit={handleSubmit}>
        <h2>Personal Information</h2>
        <label htmlFor="name">Name: </label>
        <input
          type="text"
          name="name"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <label htmlFor="email">Email: </label>
        <input
          type="email"
          name="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <label htmlFor="phone">Phone: </label>
        <input
          type="text"
          name="phone"
          id="phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export function EducationForm({ onSubmitData }: EducationFormProps) {
  const [educationInputFields, setEducationInputFields] = useState([
    { id: crypto.randomUUID(), school: "", title: "", eduDate: "" },
  ]);

  const handleFormChange = (index, event) => {
    const data = [...educationInputFields];
    data[index][event.target.name] = event.target.value;
    setEducationInputFields(data);
  };

  const addEducationForm = () => {
    const newForm = {
      id: crypto.randomUUID(),
      school: "",
      title: "",
      eduDate: "",
    };
    setEducationInputFields([...educationInputFields, newForm]);
  };

  function handleSubmit(index, event) {
    event.preventDefault();
    //check if id exists already before submitting - if it does, update existing entry, if not, add new entry
    const educationEntry = educationInputFields[index];
    onSubmitData(educationEntry);
  }

  const handleAllSubmit = (e) => {
    //todo: submit all education forms at the same time
    e.preventDefault();
    onSubmitData(educationInputFields);
    // passes an array of objects to onSubmitData
  };

  const handleRemove = (index, event) => {
    event.preventDefault();
    console.log("Removing entry at index:", index);
    console.log("educationinputfields", educationInputFields);

    const educationEntry = educationInputFields[index];
    console.log("educationEntry to remove:", educationEntry);

    const removedEntries = educationInputFields.filter(
      (entry) => entry.id !== educationEntry.id
    );
    setEducationInputFields(removedEntries);

    onSubmitData(removedEntries);
  };

  return (
    <div className="education-form forms">
      <h2>Education</h2>
      {educationInputFields.map((input, index) => {
        return (
          <div key={input.id}>
            <form onSubmit={(event) => handleSubmit(index, event)}>
              <label htmlFor="school">School: </label>
              <input
                type="text"
                name="school"
                id="school"
                value={input.school}
                onChange={(event) => handleFormChange(index, event)} //index refers to array, event is data we type into field
              />
              <label htmlFor="title">Title: </label>
              <input
                type="text"
                name="title"
                id="title"
                value={input.title}
                onChange={(event) => handleFormChange(index, event)}
              />
              <label htmlFor="eduDate">Start Date: </label>
              <input
                type="date"
                name="eduDate"
                id="eduDate"
                value={input.eduDate}
                onChange={(event) => handleFormChange(index, event)}
              />
              <div className="button-container">
                <button onClick={(event) => handleSubmit(index, event)}>
                  Submit
                </button>
                <button onClick={(event) => handleRemove(index, event)}>
                  Remove
                </button>
              </div>
            </form>
          </div>
        );
      })}
      <div className="form-action">
        <button onClick={addEducationForm}>+ Add School</button>
        <button onClick={handleAllSubmit}>Submit All Education</button>
      </div>
    </div>
  );
}

export function JobExpForm({ onSubmitData }: JobFormProps) {
  const [jobInputFields, setJobInputFields] = useState([
    {
      id: crypto.randomUUID(),
      company: "",
      position: "",
      description: "",
      jobDate: "",
    },
  ]);

  const handleFormChange = (index, event) => {
    const data = [...jobInputFields];
    data[index][event.target.name] = event.target.value;
    setJobInputFields(data);
  };

  const addJobForm = () => {
    const newForm = {
      id: crypto.randomUUID(),
      company: "",
      position: "",
      description: "",
      jobDate: "",
    };
    setJobInputFields([...jobInputFields, newForm]);
  };

  function handleSubmit(index, event) {
    event.preventDefault();
    //check if id exists already before submitting - if it does, update existing entry, if not, add new entry
    const jobEntry = jobInputFields[index];
    onSubmitData(jobEntry);
  }

  const handleAllSubmit = (event) => {
    //todo: submit all education forms at the same time
    event.preventDefault();
    onSubmitData(jobInputFields);
    // passes an array of objects to onSubmitData
  };

  const handleRemove = (index, event) => {
    event.preventDefault();

    const jobEntry = jobInputFields[index];

    const removedEntries = jobInputFields.filter(
      (entry) => entry.id !== jobEntry.id
    );
    setJobInputFields(removedEntries);

    onSubmitData(removedEntries);
  };

  return (
    <div className="job-form forms">
      <h2>Job Experience</h2>
      {jobInputFields.map((input, index) => {
        return (
          <div key={input.id}>
            <form onSubmit={(event) => handleSubmit(index, event)}>
              <label htmlFor="company">Company: </label>
              <input
                type="text"
                name="company"
                id="company"
                value={input.company}
                onChange={(event) => handleFormChange(index, event)} //index refers to array, event is data we type into field
              />
              <label htmlFor="position">Position: </label>
              <input
                type="text"
                name="position"
                id="position"
                value={input.position}
                onChange={(event) => handleFormChange(index, event)}
              />
              <label htmlFor="description">Description: </label>
              <input
                type="text"
                name="description"
                id="description"
                value={input.description}
                onChange={(event) => handleFormChange(index, event)}
              />
              <label htmlFor="jobDate">Start Date: </label>
              <input
                type="date"
                name="jobDate"
                id="jobDate"
                value={input.jobDate}
                onChange={(event) => handleFormChange(index, event)}
              />
              <div className="button-container">
                <button onClick={(event) => handleSubmit(index, event)}>
                  Submit
                </button>
                <button onClick={(event) => handleRemove(index, event)}>
                  Remove
                </button>
              </div>
            </form>
          </div>
        );
      })}
      <div className="form-action">
        <button onClick={addJobForm}>+ Add Job</button>
        <button onClick={handleAllSubmit}>Submit All Jobs</button>
      </div>
    </div>
  );
}
