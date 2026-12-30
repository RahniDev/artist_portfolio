import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Box,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import Drawer from "@mui/material/Drawer";
import LangToggle from "./LangToggle";
import type { Category, NavbarProps } from "../types";
import { getCategories } from "./apiCore";
import CategoryDropdown from "./CategoryDropdown";

const Navbar: React.FC<NavbarProps> = ({
  backgroundColor = "#FFFFFF",
  textColor = "#3a3535",
}) => {
  const linkStyle = {
    color: textColor,
    textDecoration: "none",
  };
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [categories, setCategories] = useState<Category[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [collectionsOpen, setCollectionsOpen] = useState(false);


  useEffect(() => {
    const loadCategories = async () => {
      try {
        const res = await getCategories();

        if (res.error) {
          console.error(res.error);
          return;
        }

        setCategories(res.data ?? []);
      } catch (err) {
        console.error(err);
      }
    };
    loadCategories();
  }, []);

  const MobileDrawer = () => (
    <Drawer
      anchor="left"
      open={drawerOpen}
      onClose={() => setDrawerOpen(false)}
    >
      <List sx={{ width: 280 }}>
        <ListItem disablePadding>
          <ListItemButton
            onClick={() => {
              navigate("/about");
              setDrawerOpen(false);
            }}
          >
            <ListItemText primary="About" />
          </ListItemButton>
        </ListItem>

        <CategoryDropdown
          categories={categories}
          navigate={navigate}
        />
      </List>
    </Drawer>
  );

  const DesktopLinks = () => (
    <Box
      sx={{
        flexGrow: 1,
        display: "flex",
        justifyContent: "center",
        gap: 3,
        fontWeight: 500,
      }}
    >
      <NavLink to="/" style={linkStyle}>Home</NavLink>
      <Box
        sx={{ position: "relative" }}
        onMouseEnter={() => setCollectionsOpen(true)}
        onMouseLeave={() => setCollectionsOpen(false)}
      >
        <Box
          component="span"
          sx={{
            ...linkStyle,
            cursor: "pointer",
            display: "inline-block",
          }}
        >
          Works
        </Box>

        {collectionsOpen && (
          <Box
            sx={{
              position: "absolute",
              top: "100%",
              left: "5%",
              transform: "translateX(-5%)",
              bgcolor: "white",
              color: "#3a3535",
              boxShadow: 3,
              minWidth: 220,
              zIndex: 1300,
              overflow: "visible",
            }}
          >
            <CategoryDropdown
              categories={categories}
              navigate={navigate}
            />
          </Box>
        )}
      </Box>
      <NavLink to="/about" style={linkStyle}>About</NavLink>
      <NavLink to="/contact" style={linkStyle}>Contact</NavLink>
    </Box>
  );

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        backgroundColor,
        color: textColor,
        fontSize: "15px",
        transition: "background-color 0.3s ease",
      }}
    >
      <Toolbar sx={{ display: "flex", alignItems: "center" }}>

        {/* LEFT — hamburger on mobile, logo always */}
        <Box sx={{ display: "flex", alignItems: "center", minWidth: 120, gap: 1 }}>
          {isMobile && (
            <IconButton onClick={() => setDrawerOpen(true)} sx={{ color: "#3a3535" }}>
              <MenuIcon />
            </IconButton>
          )}
          <NavLink to="/" id="logo" style={linkStyle}>SAKARI</NavLink>
        </Box>

        {/* CENTER — desktop only */}
        {!isMobile && <DesktopLinks />}

        {/* spacer on mobile to push right icons to edge */}
        {isMobile && <Box sx={{ flexGrow: 1 }} />}

        {/* RIGHT */}
          <LangToggle textColor={textColor} />
         </Toolbar>
      <MobileDrawer />
    </AppBar>
  );
};

export default Navbar;
