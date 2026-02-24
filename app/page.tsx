"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Shield } from "lucide-react"
import { KPICards } from "@/components/kpi-cards"
import { SLATracker } from "@/components/sla-tracker"
import { ROASGuardian } from "@/components/roas-guardian"
import { RescueHistory } from "@/components/rescue-history"
import { ActivityFeed } from "@/components/activity-feed"
import { DemoToggle } from "@/components/demo-toggle"
import { GuardianConfig } from "@/components/guardian-config"
import { SecurityVault } from "@/components/security-vault"
import { LoginScreen } from "@/components/login-screen"

export default function Home() {
  const [authenticated, setAuthenticated] = useState(false)
  const [demoMode, setDemoMode] = useState(false)
  const [slaMinutes, setSlaMinutes] = useState(7)
  const [criticalState, setCriticalState] = useState("cold-lead")
  const [doubleTouchMinutes, setDoubleTouchMinutes] = useState(2)

  return (
    <AnimatePresence mode="wait">
      {!authenticated ? (
        <motion.div
          key="login"
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3 }}
        >
          <LoginScreen onAuthenticated={() => setAuthenticated(true)} />
        </motion.div>
      ) : (
        <motion.div
          key="dashboard"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-background text-foreground min-h-screen"
        >
      <header className="border-border/50 sticky top-0 z-50 border-b bg-[#09090b]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="bg-aura/10 border-aura/20 flex h-9 w-9 items-center justify-center rounded-lg border">
              <Shield className="text-aura h-5 w-5" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-foreground text-lg font-semibold leading-tight tracking-tight">
                Aura Tech Command
              </h1>
              <span className="text-muted-foreground text-xs">
                Sistema de Guardianes - Humano vs IA
              </span>
            </div>
          </div>
          <DemoToggle enabled={demoMode} onToggle={setDemoMode} />
        </div>
      </header>

      <main className="mx-auto flex max-w-[1440px] flex-col gap-6 px-6 py-6">
        {/* KPI Cards */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          <KPICards />
        </motion.section>

        {/* Main grid: Left content + Right sidebar */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_380px]">
          {/* Left Column */}
          <div className="flex flex-col gap-6">
            {/* Guardian Config + SLA Tracker */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
              <GuardianConfig
                slaMinutes={slaMinutes}
                onSlaChange={setSlaMinutes}
                criticalState={criticalState}
                onCriticalStateChange={setCriticalState}
                doubleTouchMinutes={doubleTouchMinutes}
                onDoubleTouchChange={setDoubleTouchMinutes}
              />
              <SecurityVault />
            </div>

            <SLATracker
              demoMode={demoMode}
              slaMinutes={slaMinutes}
              doubleTouchMinutes={doubleTouchMinutes}
            />
            <ROASGuardian />
            <RescueHistory />
          </div>

          {/* Right Sidebar */}
          <aside>
            <div className="sticky top-24">
              <ActivityFeed slaMinutes={slaMinutes} />
            </div>
          </aside>
        </section>
      </main>
    </motion.div>
      )}
    </AnimatePresence>
  )
}
