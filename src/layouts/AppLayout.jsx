
import { useState } from "react";
import Sidebar from "../components/layout/Sidebar";
import MainContent from "../components/layout/MainContent";

function AppLayout() {
  const [collapse, setCollapse] = useState(false);

  return (
    <>
      <Sidebar collapse={collapse} />

      <MainContent
        collapse={collapse}
        setCollapse={setCollapse}
      >
        {/* Your nested pages will render here */}
      </MainContent>
    </>
  );
}

export default AppLayout;
