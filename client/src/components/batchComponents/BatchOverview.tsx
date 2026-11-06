import Grid from "@mui/material/Grid";
import BatchCard from "./BatchCard";
import { BatchOverviewProp } from "./types/batch";


 function BatchOverview({batches}:BatchOverviewProp){



    const  total_count = batches.length;
    const pending_count= batches.filter((num)=>{return num.status==="pending_inspection"}).length;
    const approved_count = batches.filter((num)=>{return num.status==="approved"}).length;
    const rejected_count = batches.filter((num)=>{return num.status==="rejected"}).length;
    const recalled_count = batches.filter((num)=>{return num.status==="recalled"}).length;


    return(
        <Grid container spacing={5}>
            <Grid size={{xs:12,sm:6,md:3}}>
                <BatchCard count={total_count} title="Total Batches"/>
            </Grid>
            <Grid size={{xs:12,sm:6,md:3}} >
                <BatchCard count={pending_count} title="Pending inspection"/>
            </Grid>
            <Grid size={{xs:12,sm:6,md:3}}>
                <BatchCard count={approved_count} title="Approved Batches"/>
            </Grid>
             <Grid size={{xs:12,sm:6,md:3}}>
                <BatchCard count={rejected_count} title="Rejected Batches"/>
            </Grid>
             <Grid size={{xs:12,sm:6,md:3}}>
                <BatchCard count={recalled_count} title="Recalled Batches"/>
            </Grid>
        </Grid>
    )
}

export default BatchOverview;