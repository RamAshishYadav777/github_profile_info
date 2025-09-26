import React from "react";
import GitHubUser from "./components/GithubUser";
import Quote from "./components/Quote";
import IPInfo from "./components/IPInfo";

const App = () => {
  return (
    <div className="container py-5">
      <h1 className="text-center mb-4">🌐 Dashboard</h1>
      <Quote />
      <IPInfo />
      <GitHubUser />
    </div>
  );
};

export default App;
