// router.jsx · Global state, routing, AI panel, KP6 log drawer
const { useState: uS, useEffect: uE, useRef: uR, useMemo: uM, useCallback: uC, createContext, useContext } = React;

const AppCtx = createContext(null);
const useApp = () => useContext(AppCtx);

const ROUTES = [
  { id: "home",      label: "主控台",       group: "*" },
  { id: "teammates", label: "AI Teammates", group: "SYS" },
  { id: "automation",label: "Automation",   group: "SYS" },
  { id: "skills",    label: "Skills · Rules · Memory", group: "SYS" },
  { id: "inbox",     label: "Inbox",        group: "SYS" },
  { id: "d1",        label: "D1 主页",      group: "D1" },
  { id: "d1-rewrite",label: "I1.2 仿写候选", group: "D1" },
  { id: "d1-attrib", label: "I1.6 单条归因", group: "D1" },
  { id: "d1-trends", label: "I1.3 趋势聚类", group: "D1" },
  { id: "d1-hooks",  label: "I1.5 钩子库",  group: "D1" },
  { id: "d2",        label: "D2 主页",      group: "D2" },
  { id: "d2-topic",  label: "KP2 选题详情", group: "D2" },
  { id: "d2-migrate",label: "I2.7 跨业务线迁移", group: "D2" },
  { id: "d2-cal",    label: "I2.5 营销日历", group: "D2" },
  { id: "d3",        label: "D3 脚本编辑器", group: "D3" },
  { id: "d3-hooks",  label: "I3.4 多钩子 A/B", group: "D3" },
  { id: "d3-audit",  label: "I3.6 脚本预审", group: "D3" },
  { id: "d3-accounts",label:"I3.7 多账号风格", group: "D3" },
  { id: "d4",        label: "D4 素材召回",  group: "D4" },
  { id: "d4-gap",    label: "KP3 缺口决策", group: "D4" },
  { id: "d4-supply", label: "补采清单",    group: "D4" },
  { id: "d4-upload", label: "I4.5 入库打标", group: "D4" },
  { id: "d5",        label: "D5 剪辑工程",  group: "D5" },
  { id: "d5-cover",  label: "I5.4 封面候选", group: "D5" },
  { id: "d6",        label: "D6 审核发布",  group: "D6" },
  { id: "d6-metrics",label: "I6.5 数据回流", group: "D6" },
];

function AppProvider({ children }) {
  // Hash-based deep linking: TripFlow M2.html#d3 jumps to D3 editor.
  const initialRoute = (() => {
    const h = (typeof window !== "undefined" && window.location.hash) ? window.location.hash.slice(1) : "";
    return ROUTES.find(r => r.id === h) ? h : "home";
  })();
  const [route, _setRoute] = uS(initialRoute);
  const setRoute = (r) => {
    _setRoute(r);
    if (typeof window !== "undefined") {
      try { window.history.replaceState(null, "", "#" + r); } catch (e) {}
    }
  };
  // listen for hashchange (so the canvas can navigate the iframe via hash)
  uE(() => {
    const onHash = () => {
      const h = window.location.hash.slice(1);
      if (ROUTES.find(r => r.id === h)) _setRoute(h);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const [logOpen, setLogOpen] = uS(false);
  const [cmdOpen, setCmdOpen] = uS(false);
  const [pushOpen, setPushOpen] = uS(true);
  const [dark, setDark] = uS(false);
  const [density, setDensity] = uS("comfy"); // comfy / compact
  const [verbosity, setVerbosity] = uS("normal"); // quiet / normal / chatty
  const [persona, setPersona] = uS("senior"); // senior / coach / silent
  const [tweaksOn, setTweaksOn] = uS(false);

  uE(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") { e.preventDefault(); setCmdOpen(o => !o); }
      else if ((e.metaKey || e.ctrlKey) && e.key === "\\") { e.preventDefault(); setLogOpen(o => !o); }
      else if (e.key === "Escape") { setCmdOpen(false); }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const ctx = { route, setRoute, logOpen, setLogOpen, cmdOpen, setCmdOpen, pushOpen, setPushOpen, dark, setDark, density, setDensity, verbosity, setVerbosity, persona, setPersona, tweaksOn, setTweaksOn };
  return <AppCtx.Provider value={ctx}>{children}</AppCtx.Provider>;
}

window.AppProvider = AppProvider;
window.useApp = useApp;
window.ROUTES = ROUTES;
