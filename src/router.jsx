import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import App from '@/App.jsx';
import NotFound from '@/pages/NotFound.jsx';
import Home from '@/pages/home/Home.jsx';
import Ged from '@/pages/main_program/ged/Ged.jsx';
import GedDetail from '@/pages/main_program/ged/GedDetail.jsx';
import GedTuition from '@/pages/main_program/ged/GedTuition.jsx';
import Esl from '@/pages/main_program/esl/Esl.jsx';
import EslDetail from '@/pages/main_program/esl/EslDetail.jsx';
import EslTuition from '@/pages/main_program/esl/EslTuition.jsx';
import Csl from '@/pages/main_program/csl/Csl.jsx';
import CslDetail from '@/pages/main_program/csl/CslDetail.jsx';
import CslTuition from '@/pages/main_program/csl/CslTuition.jsx';
import Ima from '@/pages/main_program/ima/ima.jsx';
import ImaTuition from '@/pages/main_program/ima/imaTuition.jsx';
import Itpc from '@/pages/main_program/itpc/itpc.jsx';
import ItpcTuition from '@/pages/main_program/itpc/itpcTuition.jsx';
import Condition from '@/pages/Condition.jsx';
import Ecsl from './pages/main_program/ecsl/Ecsl';
import EcslDetail from './pages/main_program/ecsl/EcslDetail';
import EcslTuition from './pages/main_program/ecsl/EcslTuition';

const AppRouter = () => (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Routes>
            <Route element={<App />}>
                <Route index path="/" element={<Home />}/>
                <Route path="ged" element={<Ged />} />
                <Route path="ged-details/:id" element={<GedDetail />}/>
                <Route path="ged-tuition" element={<GedTuition />} />
                <Route path="esl" element={<Esl />} />
                <Route path="esl-details/:id" element={<EslDetail />} />
                <Route path="esl-tuition" element={<EslTuition />} />
                <Route path="ecsl" element={<Ecsl />} />
                <Route path="ecsl-details/:id" element={<EcslDetail />} />
                <Route path="ecsl-tuition" element={<EcslTuition />} />
                <Route path="csl" element={<Csl />} />
                <Route path="csl-details/:id" element={<CslDetail />} />
                <Route path="csl-tuition" element={<CslTuition />} />           
                <Route path="ima" element={<Ima />} />
                <Route path="ima-tuition" element={<ImaTuition />} />
                <Route path="itpc" element={<Itpc />} />
                <Route path="itpc-tuition" element={<ItpcTuition />} />
                <Route path="term_bis" element={<Condition />} />
                
            </Route>
            <Route path="*" element={<NotFound />} />
        </Routes>
    </Router>
);

export default AppRouter;
