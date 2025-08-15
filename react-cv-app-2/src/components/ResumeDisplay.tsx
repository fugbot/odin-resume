export default function ResumeDisplay({ data }) {
  // const general = data.general;
  // const education = data.education;
  //below is equivalent to the two above
  const { general, education, job } = data;

  //resume display passed data because static data from parent that is being used to display only

  return (
    <div className="resume-display">
      {general && (
        <div className="general section">
          <p>{general.name}</p>
          <p>{general.phone}</p>
          <p>{general.email}</p>
        </div>
      )}

      {education && education.length > 0 && (
        <div>
          <h3>Education</h3>
          {education.map((entry, index) => {
            return (
              <div key={index}>
                <p>{entry.school}</p>
                <p>{entry.title}</p>
                <p>{entry.eduDate}</p>
              </div>
            );
          })}
        </div>
      )}

      {job && job.length > 0 && (
        <div>
          <h3>Job Experience</h3>
          {job.map((entry, index) => {
            return (
              <div key={index}>
                <p>{entry.company}</p>
                <p>{entry.position}</p>
                <p>{entry.description}</p>
                <p>{entry.jobDate}</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
