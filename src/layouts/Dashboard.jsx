import { useState } from "react";
import { Grid, Paper, Select, MenuItem } from "@mui/material";
import "./../styles/Dashboard.scss";
import { PieChart } from "@mui/x-charts/PieChart";
import PeopleOutlineOutlinedIcon from '@mui/icons-material/PeopleOutlineOutlined';
import { BarChart } from "@mui/x-charts/BarChart";
import DoneOutlinedIcon from '@mui/icons-material/DoneOutlined';
import DoneAllOutlinedIcon from '@mui/icons-material/DoneAllOutlined';
import ReplyOutlinedIcon from '@mui/icons-material/ReplyOutlined';
import MouseOutlinedIcon from '@mui/icons-material/MouseOutlined';


const gridData = [
  { id: 1, title: "Users", value: "1.2K" },
  { id: 2, title: "Revenue", value: "$12.5K" },
  { id: 3, title: "Orders", value: "320" },
  { id: 4, title: "Sessions", value: "8.4K" },
  { id: 5, title: "Retention", value: "75%" },
  { id: 6, title: "Growth", value: "4.2%" },
];

const boxData = [
  { id: 7, title: "Recipients", value: "134",icon: <PeopleOutlineOutlinedIcon /> },
  { id: 8, title: "Sent", value: "128",icon: <DoneOutlinedIcon /> },
  { id: 9, title: "Delivered", value: "128",icon: <DoneAllOutlinedIcon /> },
  { id: 10, title: "Read", value: "108",icon: <DoneAllOutlinedIcon /> },
  { id: 11, title: "Replied", value: "54",icon: <ReplyOutlinedIcon /> },
  { id: 12, title: "Clicks", value: "16",icon: <MouseOutlinedIcon /> },
];

const data = [
  { id: 1, value: 60, label: "Marketing", color: "#821adc" },
  { id: 0, value: 40, label: "Utility", color: "#2cc84a" },
 
];

const xdata = [
  { label: "Sep 10", value: 40 },
  { label: "Sep 11", value: 55 },
  { label: "Sep 12", value: 75 },
  { label: "Sep 13", value: 60 },
  { label: "Sep 14", value: 90 },
  { label: "Sep 15", value: 90 },
  { label: "Sep 16", value: 90 },
  { label: "Sep 17", value: 90 },
  { label: "Sep 18", value: 90 },
  { label: "Sep 19", value: 90 }
];

export default function Dashboard() {
  const [selectedOption, setSelectedOption] = useState("option1");

  return (
    <div className="dashboard">
      {/* Grid Layout */}
      <Grid container spacing={2} className="grid-container">
      <Grid container spacing={2} className="grid-container">
  <Grid item xs={12} sm={6} md={4}>
    <Paper className="grid-box box1">
      <span className="user-details">
      <span className="img-holder">
      <img src="/img/convobox.png" alt="" />
      </span>
      <img className="edit" src="/img/edit.png" alt="" />
     <div className="userdetailbox">
   
     <span className="usernamebar">
        <h1 className="username">Srinivash <img src="/img/verified.png" alt="" /></h1>
      

      </span>
      
      <h1 className="ph-number">+919443932288</h1>
     </div>
      </span>
      <div className="status">
        <h5>Status: <strong>Registered</strong></h5>
      </div>
      <div className="id-info">
        <h5>ID: 610524021111</h5>
        <a>Veiw Profile</a>
      </div>
    
    </Paper>
  </Grid>

  <Grid item xs={12} sm={6} md={4}>
    <Paper className="grid-box box2">
     <span className="whatsapi">
      <h1>Whatsapp Business API</h1>
      <h2>LIVE</h2>
     </span>
     <span className="quality">
      <h1>Quality Rating</h1>
      <button>High</button>
     </span>
    </Paper>
  </Grid>

  <Grid item xs={12} sm={6} md={4}>
    <Paper className="grid-box box3">
      <h1>Wallet Balance</h1>
      <span className="recharge">
        <p>A recharge is required to send messages</p>
        <h2>₹ 1,841.00</h2>
      </span>
      <div className="btn-icn">
        <button>+ Add Balance</button>
        <img src="/img/wallet.png" alt="" />
      </div>
    </Paper>
  </Grid>

  <Grid item xs={12} sm={6} md={4}>
    <Paper className="grid-box box4">
 <span className="messagesent">
  <div className="header">
    <h1>Message Sent</h1>
    <Select
            value={selectedOption}
            onChange={(e) => setSelectedOption(e.target.value)}
            className="dropdown"
          >
            <MenuItem value="option1">This Week</MenuItem>
            <MenuItem value="option2">This Month</MenuItem>
            <MenuItem value="option3">This Year</MenuItem>
          </Select>
  </div>
  <div className="messageinfo">
    <div className="piechart">
    <PieChart
        series={[
          {
            data,
            innerRadius: 70,
            outerRadius: 50,
            paddingAngle: 2,
            cornerRadius: 1,
            cx: "150%", // Centers horizontally
            cy: "50%", // Centers vertically
          },
        ]}
        slotProps={{ legend: { hidden: true } }}
        sx={{
          "& .MuiChartsLegend-root": { display: "none" }, // ✅ Hides legend space
        }}
        width={150} // Increase width to prevent cropping
        height={150} // Increase height to prevent cropping
      />
    </div>
    <div className="piechartinfo">
      <div className="textinfo">
        <div className="textdata violet">
        <h6><p className="round violet"></p>Marketing</h6>
        <p className="violet">186</p>  
        </div>
        <div className="textdata green">
        <h6><p className="round green"></p>Utility</h6>
        <p className="green">210</p>  
 
        </div>
      </div>
      <div className="total">
        <h3>Total: <strong>396</strong> Messages</h3>
      </div>
    </div>
  </div>
 </span>
    </Paper>
  </Grid>

  <Grid item xs={12} sm={6} md={4}>
    <Paper className="grid-box box3">
    <h1>Basic Plan</h1>
      <span className="recharge">
        <p>Your Subscription is Valid Till</p>
        <h2>30/08/2025</h2>
      </span>
      <div className="btn-icn">
        <button>Upgrade/Renew</button>
        {/* <img src="/img/convobox.png" alt="" /> */}
      </div>
    </Paper>
  </Grid>

  <Grid item xs={12} sm={6} md={4}>
    <Paper className="grid-box box3">
    <h1>Messaging Limits</h1>
      <span className="recharge">
        <h2>1000</h2>
        <p>Business-initiated conversations in a rolling 24-hour period</p>
      </span>
      <div className="btn-icnx">
    <a href="">Read more</a>
      </div>
    </Paper>
  </Grid>
</Grid>

</Grid>


      {/* Box Section */}
      <div className="box-container">
        <div className="box-header">
          <h1>Broadcast Overview</h1>
          <Select
            value={selectedOption}
            onChange={(e) => setSelectedOption(e.target.value)}
            className="dropdown"
          >
            <MenuItem value="option1">Past 7 Days</MenuItem>
            <MenuItem value="option2">Last Month</MenuItem>
            <MenuItem value="option3">This Year</MenuItem>
          </Select>
        </div>

        <div className="item-container">
          {boxData.map((item,index) => (
            <Paper key={item.id} className="box">
           <div className="span-details">
           <h6 style={{ color: index === 3 ? "blue" : "" }}>{item.icon}</h6>
            <h4>{item.title}</h4>
           </div>
              <p className="value">{item.value}</p>
            </Paper>
          ))}
        </div>
      </div>


<div className="bargraph">
<BarChart
className="barchart"
      xAxis={[
        { 
          scaleType: "band", 
          data: xdata.map((item) => item.label), 
          // label: "Months"
        }
      ]}
      yAxis={[]}
      series={[
        { 
          data: xdata.map((item) => item.value),
          // label: "Revenue",
          color: "#821adc",
          gapRatio: 2,
          // Custom Bar Color
        }
      ]}

      slotProps={{
        bar: {
          style: {
            rx: 10, // Rounded corners (radius)
            width: 15,
            display:"flex",
            justifyContent:"center",
            alignItems:"center" // Adjust thickness (not directly supported, so use barPadding)
          },
        },
      }}
       
      barPadding={0.}
      // grid={{ vertical: true, horizontal: true }} // Adds Grid Lines
      tooltip={{ trigger: "axis" }} 
      sx={{ mx: "auto", display: "flex", justifyContent: "center" }} // Enables Tooltip
      
      height={400}
    />
</div>

    </div>
  );
}
