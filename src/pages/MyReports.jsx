import React,{useEffect,useState} from "react";
import { getMyReports } from "../services/reportService";
import PatientNavbar from "./PatientNavbar";
import Page from "../components/Layout/Page";
import Card from "../components/UI/Card";

function MyReports(){

const [data,setData]=useState([]);

useEffect(()=>{
loadReports();
},[]);

const loadReports = async()=>{
const res = await getMyReports();
setData(res.data);
};

return(

<div className="ui-page">
<PatientNavbar />
<Page title="My Reports">
<Card paddedLg style={{ maxWidth: 980 }}>

<ul>

{data.map((r)=>(
<li key={r.id}>
Diagnosis: {r.diagnosis} | Tests: {r.tests}
</li>
))}

</ul>

</Card>
</Page>
</div>

);
}

export default MyReports;