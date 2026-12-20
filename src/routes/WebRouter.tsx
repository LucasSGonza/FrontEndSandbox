import { Navigate, Route, Routes } from "react-router";
import { BasicComponentList } from "@/pages";

const WebRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/1" replace />} />
      <Route path="/1" element={<BasicComponentList />} />
    </Routes>
  );
};

export default WebRouter;
