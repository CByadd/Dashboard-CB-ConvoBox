import React from "react";
import { Drawer, List, ListItem, ListItemText, ListItemIcon } from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import AnalyticsIcon from "@mui/icons-material/BarChart";
import SettingsIcon from "@mui/icons-material/Settings";
import './../styles/Sidebar.scss';
// import SmsOutlinedIcon from '@mui/icons-material/SmsOutlined';

const Sidebar = () => {
  return (
    <Drawer variant="permanent" anchor="left" className="sidebar">
    <div className="logoh">
    <img src="/img/convobox.png" alt="" className="logo" />
    </div>
      <List>
        <ListItem button>
          <ListItemIcon>
          <img src="/img/app.png" alt="Custom Icon" style={{ width: 24, height: 24 }} />
          </ListItemIcon>
          <ListItemText primary="Home" />
        </ListItem>
        <ListItem button>
          <ListItemIcon>
          <img src="/img/message.png" alt="Custom Icon" style={{ width: 24, height: 24 }} />
          </ListItemIcon>
          <ListItemText primary="Home" />
        </ListItem>
        <ListItem button>
          <ListItemIcon>
          <img src="/img/messager.png" alt="Custom Icon" style={{ width: 24, height: 24 }} />
          </ListItemIcon>
          <ListItemText primary="Home" />
        </ListItem>
        
        <ListItem button>
          <ListItemIcon>
          <img src="/img/analytics.png" alt="Custom Icon" style={{ width: 24, height: 24 }} />
          </ListItemIcon>
          <ListItemText primary="Analytics" />
        </ListItem>
        
        <ListItem button>
          <ListItemIcon>
          <img src="/img/people.png" alt="Custom Icon" style={{ width: 24, height: 24 }} />
          </ListItemIcon>
          <ListItemText primary="Settings" />
        </ListItem>

        {/* Example with an Image */}
        <ListItem button>
          <ListItemIcon>
            <img src="/img/settings.png" alt="Custom Icon" style={{ width: 24, height: 24 }} />
          </ListItemIcon>
          <ListItemText primary="Custom Item" />
        </ListItem>
      </List>
    </Drawer>
  );
};

export default Sidebar;
