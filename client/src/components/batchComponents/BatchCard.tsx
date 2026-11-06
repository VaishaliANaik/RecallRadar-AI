import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";

interface BatchCardProps{
    count:number,
    title:string
}

function BatchCard({count,title}:BatchCardProps) {
    return(
          <Paper elevation={2}
    sx={{
        p:3
    }}>

        <Typography variant="h4" sx={{fontWeight:"bold"}}>{count}</Typography>
        <Typography variant="body1">{title}</Typography>
    </Paper>
    )
}

export default BatchCard;