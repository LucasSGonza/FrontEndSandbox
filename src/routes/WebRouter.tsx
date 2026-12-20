import { Navigate, Route, Routes } from "react-router";
import { BasicComponentList } from "@/pages";

const WebRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/basic-list" replace />} />
      <Route path="/basic-list" element={<BasicComponentList />} />
    </Routes>
  );
};

export default WebRouter;
