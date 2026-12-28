// import React from 'react'
import Card from "./components/Card"
const App = () => {
   const jobs = [
  {
    brandLogo: "https://www.google.com/s2/favicons?domain=google.com&sz=128",
    companyName: "Google",
    datePosted: "2 days ago",
    post: "Frontend Developer",
    tag1: "Full-Time",
    tag2: "Senior Level",
    pay: "$120/hr",
    location: "Mountain View, USA",
  },
  {
    brandLogo: "https://www.google.com/s2/favicons?domain=amazon.com&sz=128",
    companyName: "Amazon",
    datePosted: "5 days ago",
    post: "Senior UI/UX Designer",
    tag1: "Full-Time",
    tag2: "Mid Level",
    pay: "$95/hr",
    location: "Seattle, USA",
  },
  {
    brandLogo: "https://www.google.com/s2/favicons?domain=microsoft.com&sz=128",
    companyName: "Microsoft",
    datePosted: "1 week ago",
    post: "React Native Engineer",
    tag1: "Full-Time",
    tag2: "Senior Level",
    pay: "$110/hr",
    location: "Redmond, USA",
  },
  {
    brandLogo: "https://www.google.com/s2/favicons?domain=apple.com&sz=128",
    companyName: "Apple",
    datePosted: "3 days ago",
    post: "iOS Developer",
    tag1: "Full-Time",
    tag2: "Senior Level",
    pay: "$130/hr",
    location: "Cupertino, USA",
  },
  {
    brandLogo: "https://www.google.com/s2/favicons?domain=meta.com&sz=128",
    companyName: "Meta",
    datePosted: "4 days ago",
    post: "Product Designer",
    tag1: "Part-Time",
    tag2: "Mid Level",
    pay: "$85/hr",
    location: "Menlo Park, USA",
  },
  {
    brandLogo: "https://www.google.com/s2/favicons?domain=netflix.com&sz=128",
    companyName: "Netflix",
    datePosted: "6 days ago",
    post: "Full Stack Engineer",
    tag1: "Full-Time",
    tag2: "Senior Level",
    pay: "$140/hr",
    location: "Los Gatos, USA",
  },
  {
    brandLogo: "https://www.google.com/s2/favicons?domain=tesla.com&sz=128",
    companyName: "Tesla",
    datePosted: "1 day ago",
    post: "Software Engineer",
    tag1: "Full-Time",
    tag2: "Junior Level",
    pay: "$75/hr",
    location: "Austin, USA",
  },
  {
    brandLogo: "https://www.google.com/s2/favicons?domain=airbnb.com&sz=128",
    companyName: "Airbnb",
    datePosted: "2 weeks ago",
    post: "UI Engineer",
    tag1: "Remote",
    tag2: "Mid Level",
    pay: "$90/hr",
    location: "San Francisco, USA",
  },
  {
    brandLogo: "https://www.google.com/s2/favicons?domain=spotify.com&sz=128",
    companyName: "Spotify",
    datePosted: "3 weeks ago",
    post: "Backend Developer",
    tag1: "Full-Time",
    tag2: "Senior Level",
    pay: "$105/hr",
    location: "Stockholm, Sweden",
  },
  {
    brandLogo: "https://www.google.com/s2/favicons?domain=nvidia.com&sz=128",
    companyName: "NVIDIA",
    datePosted: "5 days ago",
    post: "Web Platform Engineer",
    tag1: "Full-Time",
    tag2: "Senior Level",
    pay: "$125/hr",
    location: "Santa Clara, USA",
  },
];
  return (
    <div className="parent">
     { jobs.map(function (elem) {
        return <Card companyName={elem.companyName} datePosted={elem.datePosted} brandLogo={elem.brandLogo} 
            post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location}
        />;
      })}
      
    </div>
  )
}

export default App
