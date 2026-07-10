import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppShell } from "./components/layout/AppShell";
import { SplashScreen } from "./components/common/SplashScreen";
import { HomePage } from "./pages/HomePage";
import { InfoDetailPage } from "./pages/InfoDetailPage";
import { InfoListPage } from "./pages/InfoListPage";
import { QnaListPage } from "./pages/QnaListPage";
import { QnaDetailPage } from "./pages/QnaDetailPage";
import { QnaWritePage } from "./pages/QnaWritePage";
import { SharingListPage } from "./pages/SharingListPage";
import { SharingDetailPage } from "./pages/SharingDetailPage";
import { SharingWritePage } from "./pages/SharingWritePage";
import { ChatListPage } from "./pages/ChatListPage";
import { ChatRoomPage } from "./pages/ChatRoomPage";
import { MyPage } from "./pages/MyPage";
import { LoginPage } from "./pages/LoginPage";
import { SignupPage } from "./pages/SignupPage";
import { WelcomePage } from "./pages/WelcomePage";
import { useLargeTextMode } from "./hooks/useLargeTextMode";

function App() {
  const [showSplash, setShowSplash] = useState(true);
  useLargeTextMode();

  return (
    <>
      {showSplash ? <SplashScreen onDone={() => setShowSplash(false)} /> : null}
      <BrowserRouter>
        <Routes>
          <Route path="/welcome" element={<WelcomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route element={<AppShell />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/info" element={<InfoListPage />} />
            <Route path="/info/:tipId" element={<InfoDetailPage />} />
            <Route path="/qna" element={<QnaListPage />} />
            <Route path="/qna/write" element={<QnaWritePage />} />
            <Route path="/qna/:postId" element={<QnaDetailPage />} />
            <Route path="/chat" element={<ChatListPage />} />
            <Route path="/chat/:roomId" element={<ChatRoomPage />} />
            <Route path="/sharing" element={<SharingListPage />} />
            <Route path="/sharing/write" element={<SharingWritePage />} />
            <Route path="/sharing/:itemId" element={<SharingDetailPage />} />
            <Route path="/me" element={<MyPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
