import { Outlet } from "react-router-dom";
import Header from "./components/layout/Header";
import axios from "./util/axios.customize";
import { useContext, useEffect } from "react";
import { AuthContext } from "./components/context/AuthContext";
import { Spin } from "antd";

function App() {
  const { setAuth, appLoading, setAppLoading } = useContext(AuthContext);

  useEffect(() => {
    const fetchAccount = async () => {
      setAppLoading(true);
      try {
        const token = localStorage.getItem("access_token");
        if (!token) {
          setAppLoading(false);
          return;
        }
        const res = await axios.get("/v1/api/account");
        if (res && res.EC === 0 && res.data) {
          setAuth({
            isAuthenticated: true,
            user: {
              email: res.data.email,
              name: res.data.name
            }
          })
        }
      } catch (error) {
        // User not authenticated, clear token
        localStorage.removeItem("access_token");
      } finally {
        setAppLoading(false);
      }
    }

    fetchAccount()
  }, [])

  return (
    <>
      {appLoading === true ?
        <div style={{
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)"
        }}>
          <Spin />
        </div>
        :
        <>
          <Header />
          <Outlet />
        </>
      }
    </>
  )
}

export default App