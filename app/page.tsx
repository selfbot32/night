"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function NightRewardsPage() {
  const [discord, setDiscord] = useState("")
  const [moonParticles, setMoonParticles] = useState<
    Array<{ id: number; left: number; delay: number; duration: number }>
  >([])

  useEffect(() => {
    const particles = Array.from({ length: 25 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 15,
      duration: 20 + Math.random() * 15,
    }))
    setMoonParticles(particles)
  }, [])

  const robuxProducts = [
    { amount: "2,000", invites: 3 },
    { amount: "5,000", invites: 5 },
    { amount: "7,000", invites: 7 },
  ]

  const brainrotProducts = [
    { speed: "1M/s", invites: 2 },
    { speed: "2M/s", invites: 3 },
    { speed: "3/4M/s", invites: 4 },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden relative font-[family-name:var(--font-rajdhani)]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {moonParticles.map((particle) => (
          <div
            key={particle.id}
            className="absolute bottom-0 text-xl opacity-0 animate-float-moon"
            style={{
              left: `${particle.left}%`,
              animationDelay: `${particle.delay}s`,
              animationDuration: `${particle.duration}s`,
            }}
          >
            🌙
          </div>
        ))}
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-primary/30 rounded-full blur-3xl animate-pulse-glow" />
        <div
          className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-accent/25 rounded-full blur-3xl animate-pulse-glow"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute top-1/2 left-1/3 w-[400px] h-[400px] bg-primary/20 rounded-full blur-3xl animate-pulse-glow"
          style={{ animationDelay: "4s" }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 max-w-7xl">
        <header className="flex items-center gap-4 mb-16 animate-slide-in-left">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Night%20Rewards-PH4bF5W0aUcoZmirrMHDkc2dXvBNxR.png"
            alt="Night Rewards Logo"
            className="w-16 h-16 md:w-20 md:h-20 rounded-2xl shadow-2xl shadow-primary/50 animate-glow"
          />
          <div>
            <h1 className="text-4xl md:text-6xl font-black text-shine-3d font-[family-name:var(--font-orbitron)] tracking-tight">
              NIGHT REWARDS
            </h1>
            <p className="text-sm md:text-lg text-accent font-bold tracking-wide">Seu lugar de Robux confiável ₪</p>
          </div>
        </header>

        <div className="flex justify-center mb-8 animate-bounce-in" style={{ animationDelay: "0.2s" }}>
          <div className="bg-gradient-to-r from-accent via-primary to-accent p-1 rounded-2xl animate-shimmer">
            <div className="bg-background px-8 py-3 rounded-xl">
              <p className="text-xl md:text-2xl font-black text-accent font-[family-name:var(--font-orbitron)] text-center flex items-center gap-3">
                <span className="text-2xl">⚡</span>
                OFERTA LIMITADA
                <span className="text-2xl">⚡</span>
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-center mb-16 animate-scale-in" style={{ animationDelay: "0.3s" }}>
          <Card className="relative bg-gradient-to-br from-primary/40 via-accent/30 to-primary/40 backdrop-blur-md p-8 md:p-10 rounded-3xl border-2 border-primary/60 shadow-2xl shadow-primary/30 max-w-2xl w-full">
            <div className="absolute -top-8 -right-8">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/blob_present-7OARkYt5yAIZAumN7CIwCyGfP7L4XF.gif"
                alt="Gift"
                className="w-24 h-24 md:w-28 md:h-28 drop-shadow-2xl"
              />
            </div>
            <div className="text-center">
              <span className="text-6xl md:text-7xl mb-4 block animate-float">⚡</span>
              <p className="text-3xl md:text-4xl font-black text-white mb-3 font-[family-name:var(--font-orbitron)]">
                Convidou = recebeu na hora
              </p>
              <p className="text-lg md:text-xl text-white/90 font-semibold">Recompensas instantâneas e automáticas!</p>
            </div>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <Card
            className="bg-card/90 backdrop-blur-md border-2 border-primary/40 p-8 rounded-3xl hover:border-primary/70 transition-all duration-500 shadow-xl hover:shadow-2xl hover:shadow-primary/30 animate-slide-in-left"
            style={{ animationDelay: "0.4s" }}
          >
            <div className="flex items-center gap-4 mb-8">
              <img
                src="/robux-icon.webp"
                alt="Robux"
                className="w-16 h-16 md:w-20 md:h-20 drop-shadow-2xl animate-float"
              />
              <div>
                <h2 className="text-4xl md:text-5xl font-black text-primary font-[family-name:var(--font-orbitron)]">
                  ROBUX
                </h2>
                <p className="text-base md:text-lg text-muted-foreground font-semibold">Moeda premium do Roblox</p>
              </div>
            </div>
            <div className="space-y-5">
              {robuxProducts.map((product, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-secondary/80 to-secondary/60 backdrop-blur-sm p-6 md:p-7 rounded-2xl border-2 border-primary/30 hover:border-primary/60 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-primary/20 animate-scale-in"
                  style={{ animationDelay: `${0.5 + index * 0.1}s` }}
                >
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <div className="flex items-center gap-4">
                      <img src="/robux-icon.webp" alt="Robux" className="w-12 h-12 md:w-14 md:h-14" />
                      <div>
                        <span className="text-3xl md:text-4xl font-black text-primary font-[family-name:var(--font-orbitron)]">
                          {product.amount}
                        </span>
                        <p className="text-sm text-muted-foreground font-semibold">Robux</p>
                      </div>
                    </div>
                    <Badge className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 text-white text-lg md:text-xl px-6 py-3 font-black shadow-lg font-[family-name:var(--font-orbitron)]">
                      {product.invites} convites
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card
            className="bg-card/90 backdrop-blur-md border-2 border-accent/40 p-8 rounded-3xl hover:border-accent/70 transition-all duration-500 shadow-xl hover:shadow-2xl hover:shadow-accent/30 animate-slide-in-right"
            style={{ animationDelay: "0.4s" }}
          >
            <div className="flex items-center gap-4 mb-8">
              <span className="text-6xl md:text-7xl drop-shadow-2xl animate-float">🧠</span>
              <div>
                <h2 className="text-4xl md:text-5xl font-black text-accent font-[family-name:var(--font-orbitron)]">
                  BRAINROT
                </h2>
                <p className="text-base md:text-lg text-muted-foreground font-semibold">Items secretos exclusivos</p>
              </div>
            </div>
            <div className="space-y-5">
              {brainrotProducts.map((product, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-secondary/80 to-secondary/60 backdrop-blur-sm p-6 md:p-7 rounded-2xl border-2 border-accent/30 hover:border-accent/60 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-accent/20 relative overflow-hidden animate-scale-in"
                  style={{ animationDelay: `${0.5 + index * 0.1}s` }}
                >
                  <div
                    className="absolute top-3 right-3 animate-bounce-in"
                    style={{ animationDelay: `${0.6 + index * 0.1}s` }}
                  >
                    <Badge className="bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-500 text-black font-black text-sm px-4 py-2 shadow-lg shadow-amber-500/50 font-[family-name:var(--font-orbitron)]">
                      <span className="mr-1.5 text-base">🔒</span>
                      SECRET
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <div className="flex items-center gap-4">
                      <span className="text-5xl md:text-6xl">⚡</span>
                      <div>
                        <span className="text-3xl md:text-4xl font-black text-accent font-[family-name:var(--font-orbitron)]">
                          {product.speed}
                        </span>
                        <p className="text-sm text-muted-foreground font-semibold">Velocidade</p>
                      </div>
                    </div>
                    <Badge className="bg-gradient-to-r from-accent to-accent/80 hover:from-accent/90 hover:to-accent/70 text-black text-lg md:text-xl px-6 py-3 font-black shadow-lg font-[family-name:var(--font-orbitron)]">
                      {product.invites} convites
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <Card
          className="bg-card/90 backdrop-blur-md border-2 border-primary/40 p-8 md:p-10 rounded-3xl mb-12 shadow-xl animate-fade-in-up"
          style={{ animationDelay: "0.6s" }}
        >
          <div className="flex items-center gap-4 mb-8">
            <span className="text-6xl md:text-7xl drop-shadow-2xl">📋</span>
            <div>
              <h2 className="text-4xl md:text-5xl font-black font-[family-name:var(--font-orbitron)]">
                Como Resgatar Robux
              </h2>
              <p className="text-base md:text-lg text-muted-foreground font-semibold">Siga o formato abaixo</p>
            </div>
          </div>
          <div className="bg-gradient-to-br from-secondary/70 to-secondary/50 backdrop-blur-sm p-6 md:p-8 rounded-2xl border-2 border-primary/30">
            <p className="text-muted-foreground mb-6 flex items-center gap-3 text-lg md:text-xl font-semibold">
              <span className="text-2xl">ℹ️</span>
              Envie esta mensagem para resgatar seus Robux:
            </p>
            <div className="bg-background/80 p-6 md:p-8 rounded-xl font-mono text-base md:text-lg border-2 border-primary/40 shadow-inner">
              <p className="mb-3">
                <span className="text-primary font-black">Nick:</span>{" "}
                <span className="text-muted-foreground font-semibold">(não pode ser display name)</span>
              </p>
              <p className="mb-3">
                <span className="text-primary font-black">Produto:</span>{" "}
                <span className="text-muted-foreground font-semibold">(Robux ou Brainrot)</span>
              </p>
              <p className="mb-3">
                <span className="text-primary font-black">Quantidade:</span>{" "}
                <span className="text-muted-foreground font-semibold">(ex: 2,000)</span>
              </p>
              <p>
                <span className="text-primary font-black">Quantos convites:</span>{" "}
                <span className="text-muted-foreground font-semibold">(ex: 3)</span>
              </p>
            </div>
          </div>
        </Card>

        <Card
          className="bg-gradient-to-br from-primary/30 via-accent/20 to-primary/30 backdrop-blur-md border-2 border-primary/50 p-8 md:p-10 rounded-3xl shadow-2xl shadow-primary/20 animate-scale-in"
          style={{ animationDelay: "0.7s" }}
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="text-6xl md:text-7xl drop-shadow-2xl">💬</span>
            <div>
              <h3 className="text-4xl md:text-5xl font-black font-[family-name:var(--font-orbitron)]">Discord</h3>
              <p className="text-base md:text-lg text-muted-foreground font-semibold">Entre em contato para resgatar</p>
            </div>
          </div>
          <input
            type="text"
            value={discord}
            onChange={(e) => setDiscord(e.target.value)}
            placeholder="Seu Discord aqui..."
            className="w-full bg-background/80 p-5 md:p-6 rounded-xl border-2 border-primary/40 text-lg md:text-xl focus:outline-none focus:border-primary focus:shadow-lg focus:shadow-primary/30 transition-all placeholder:text-muted-foreground/50 font-semibold"
          />
          {discord && (
            <div className="mt-6 bg-background/70 p-5 md:p-6 rounded-xl border-2 border-accent/40">
              <p className="text-xl md:text-2xl font-mono text-center text-accent font-black font-[family-name:var(--font-orbitron)]">
                {discord}
              </p>
            </div>
          )}
        </Card>

        <footer
          className="text-center mt-16 text-muted-foreground animate-fade-in-up"
          style={{ animationDelay: "0.8s" }}
        >
          <div className="flex items-center justify-center gap-3 mb-6 flex-wrap">
            <span className="text-3xl">✅</span>
            <p className="text-lg md:text-xl font-bold">Sistema de recompensas automático e instantâneo</p>
          </div>
          <div className="flex items-center justify-center gap-3 text-base md:text-lg flex-wrap font-semibold">
            <span className="text-primary text-2xl">©</span>
            <span>2025 Night Rewards ₪</span>
            <span className="hidden md:inline">•</span>
            <span className="text-accent">Seu lugar de Robux confiável</span>
          </div>
        </footer>
      </div>
    </div>
  )
}
