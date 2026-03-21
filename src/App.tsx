import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { AppShell } from '@/components/layout/AppShell';
import WarRoom from '@/pages/WarRoom';
import ScenarioBuilder from '@/pages/ScenarioBuilder';
import LiveWarGame from '@/pages/LiveWarGame';
import TeamDeliberation from '@/pages/TeamDeliberation';
import TeamProfile from '@/pages/TeamProfile';
import ExecutiveDebrief from '@/pages/ExecutiveDebrief';
import AddCompetitor from '@/pages/AddCompetitor';
import History from '@/pages/History';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<Navigate to="/war-room" replace />} />
          <Route path="war-room" element={<WarRoom />} />
          <Route path="scenario/new" element={<ScenarioBuilder />} />
          <Route path="wargame/:id" element={<LiveWarGame />} />
          <Route
            path="wargame/:id/team/:teamId/round/:roundNum"
            element={<TeamDeliberation />}
          />
          <Route path="team/:teamId" element={<TeamProfile />} />
          <Route path="debrief/:id" element={<ExecutiveDebrief />} />
          <Route path="competitors/add" element={<AddCompetitor />} />
          <Route path="history" element={<History />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
