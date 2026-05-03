// src/app.jsx · Main app: routes screens, applies tweaks, mounts shell
const { useEffect: appE } = React;

function TweaksPanelTF() {
  const { dark, setDark, density, setDensity, verbosity, setVerbosity, persona, setPersona } = useApp();
  if (typeof TweaksPanel === "undefined") return null;
  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="外观">
        <TweakToggle label="深色模式" value={dark} onChange={setDark}/>
        <TweakRadio label="密度" value={density} onChange={setDensity}
          options={[{value:"comfy",label:"舒适"},{value:"compact",label:"紧凑"}]}/>
      </TweakSection>
      <TweakSection label="AI 行为">
        <TweakRadio label="AI 在场感" value={verbosity} onChange={setVerbosity}
          options={[{value:"quiet",label:"静默"},{value:"normal",label:"标准"},{value:"chatty",label:"主动"}]}/>
        <TweakRadio label="助手人格" value={persona} onChange={setPersona}
          options={[{value:"senior",label:"资深"},{value:"coach",label:"教练"},{value:"silent",label:"工具"}]}/>
      </TweakSection>
    </TweaksPanel>
  );
}

function ScreenRouter() {
  const { route } = useApp();
  switch (route) {
    case "home":        return <HomeScreen/>;
    case "d1":          return <D1Home/>;
    case "d1-rewrite":  return <D1Rewrite/>;
    case "d1-attrib":   return <D1Attrib/>;
    case "d1-trends":   return <D1Trends/>;
    case "d1-hooks":    return <D1Hooks/>;
    case "d2":          return <D2Home/>;
    case "d2-topic":    return <D2Topic/>;
    case "d2-migrate":  return <D2Migrate/>;
    case "d2-cal":      return <D2Cal/>;
    case "d3":          return <D3Editor/>;
    case "d3-hooks":    return <D3HooksAB/>;
    case "d3-audit":    return <D3Audit/>;
    case "d3-accounts": return <D3Accounts/>;
    case "d4":          return <D4Home/>;
    case "d4-gap":      return <D4Gap/>;
    case "d4-supply":   return <D4Supply/>;
    case "d4-upload":   return <D4Upload/>;
    case "d5":          return <D5Editor/>;
    case "d5-cover":    return <D5Cover/>;
    case "d6":          return <D6Home/>;
    case "d6-metrics":  return <D6Metrics/>;
    case "teammates":   return <TeammatesScreen/>;
    case "automation":  return <AutomationScreen/>;
    case "skills":      return <SkillsScreen/>;
    case "inbox":       return <InboxScreen/>;
    default:            return <HomeScreen/>;
  }
}

function App() {
  const { dark, density } = useApp();
  appE(() => {
    const root = document.getElementById("root");
    if (!root) return;
    root.classList.toggle("tf-dark", !!dark);
    root.dataset.density = density;
  }, [dark, density]);
  return (
    <div className="tf-app">
      <ShellTopbar/>
      <JourneyRail/>
      <div className="tf-body">
        <ShellSidebar/>
        <div className="tf-main">
          <div className="tf-main-inner">
            <ScreenRouter/>
          </div>
        </div>
        <AIConversationPanel/>
        <LogDrawer/>
      </div>
      <CmdPalette/>
      <TweaksPanelTF/>
      <MemoryLoopToast/>
    </div>
  );
}

function Root() {
  return <AppProvider><App/></AppProvider>;
}

ReactDOM.createRoot(document.getElementById("root")).render(<Root/>);
