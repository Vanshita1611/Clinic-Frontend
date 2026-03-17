import React,{useEffect,useState} from "react";
import { getMyPrescriptions } from "../services/prescriptionService";
import PatientNavbar from "./PatientNavbar";
import Page from "../components/Layout/Page";
import Card from "../components/UI/Card";

function MyPrescriptions(){

const [data,setData]=useState([]);

useEffect(()=>{
loadData();
},[]);

const loadData = async()=>{
const res = await getMyPrescriptions();
setData(res.data);
};

return(

<div className="ui-page">
<PatientNavbar />
<Page title="My Prescriptions">
<Card paddedLg style={{ maxWidth: 980 }}>

<ul>

{data.map((p)=>(
<li key={p.id}>
{p.medicines} - {p.notes}
</li>
))}

</ul>

</Card>
</Page>
</div>

);
}

export default MyPrescriptions;