'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Shield, Zap, TrendingUp, Users } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const features = [
  {
    icon: Shield,
    title: 'Proteção contra MEV',
    description: 'Elimina extração de valor máximo através de ordenação justa de transações',
    color: 'text-mev-success'
  },
  {
    icon: Zap,
    title: 'Commit-Reveal',
    description: 'Esquema criptográfico que garante privacidade durante a fase de commitment',
    color: 'text-mev-primary'
  },
  {
    icon: TrendingUp,
    title: 'Analytics em Tempo Real',
    description: 'Monitoramento completo de métricas MEV e eficiência da plataforma',
    color: 'text-mev-accent'
  },
  {
    icon: Users,
    title: 'Descentralizado',
    description: 'Arquitetura distribuída sem pontos centrais de falha',
    color: 'text-mev-secondary'
  },
];

const stats = [
  { label: 'Transações Protegidas', value: '1.2M+', change: '+23%' },
  { label: 'MEV Savings', value: '₿ 234.5', change: '+45%' },
  { label: 'Usuários Ativos', value: '12.8K', change: '+12%' },
  { label: 'Eficiência Média', value: '94.2%', change: '+3%' },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-mev-primary/5">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <motion.div
          initial="initial"
          animate="animate"
          variants={staggerContainer}
          className="text-center space-y-8"
        >
          <motion.div variants={fadeInUp} className="space-y-4">
            <Badge variant="outline" className="px-4 py-2">
              🚀 Versão Beta - Sepolia Testnet
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold">
              <span className="bg-gradient-to-r from-mev-primary via-mev-secondary to-mev-accent bg-clip-text text-transparent">
                MEV Mitigation
              </span>
              <br />
              Platform
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Proteja suas transações contra extração de valor máximo (MEV) com nossa plataforma 
              descentralizada que implementa ordenação justa através de esquemas commit-reveal.
            </p>
          </motion.div>

          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/dashboard">
              <Button size="lg" className="mev-button-primary group">
                Acessar Dashboard
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/docs">
              <Button variant="outline" size="lg">
                Documentação
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-16">
        <motion.div
          initial="initial"
          animate="animate"
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => (
            <motion.div key={stat.label} variants={fadeInUp}>
              <Card className="mev-stats-card text-center">
                <CardContent className="pt-6">
                  <div className="mev-metric-value">{stat.value}</div>
                  <div className="mev-metric-label">{stat.label}</div>
                  <Badge variant="secondary" className="mt-2">
                    {stat.change}
                  </Badge>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <motion.div
          initial="initial"
          animate="animate"
          variants={staggerContainer}
          className="space-y-16"
        >
          <motion.div variants={fadeInUp} className="text-center space-y-4">
            <h2 className="text-4xl font-bold">
              Características da Plataforma
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Tecnologia de ponta para garantir transações justas e protegidas
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div key={feature.title} variants={fadeInUp}>
                <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                  <CardHeader className="text-center">
                    <div className={`mx-auto mb-4 ${feature.color}`}>
                      <feature.icon size={48} />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-center leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* How It Works Section */}
      <section className="container mx-auto px-4 py-20">
        <motion.div
          initial="initial"
          animate="animate"
          variants={staggerContainer}
          className="space-y-16"
        >
          <motion.div variants={fadeInUp} className="text-center space-y-4">
            <h2 className="text-4xl font-bold">Como Funciona</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Processo simples em três etapas para transações protegidas
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Commitment',
                description: 'Submeta um hash criptográfico da sua transação durante a fase de commitment',
                icon: '🔒'
              },
              {
                step: '02',
                title: 'Reveal',
                description: 'Revele sua transação real durante a fase de reveal para validação',
                icon: '🔍'
              },
              {
                step: '03',
                title: 'Execution',
                description: 'Transações são executadas em ordem justa, protegidas contra MEV',
                icon: '⚡'
              }
            ].map((step, index) => (
              <motion.div key={step.step} variants={fadeInUp}>
                <Card className="relative overflow-hidden group hover:shadow-xl transition-all duration-300">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-mev-primary to-mev-accent" />
                  <CardHeader className="text-center">
                    <div className="text-4xl mb-4">{step.icon}</div>
                    <div className="text-sm font-mono text-muted-foreground mb-2">
                      ETAPA {step.step}
                    </div>
                    <CardTitle className="text-2xl">{step.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-center text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <motion.div
          initial="initial"
          animate="animate"
          variants={fadeInUp}
          className="text-center"
        >
          <Card className="max-w-4xl mx-auto bg-gradient-to-r from-mev-primary/10 via-mev-secondary/10 to-mev-accent/10 border-mev-primary/20">
            <CardContent className="py-16 px-8">
              <h2 className="text-4xl font-bold mb-6">
                Pronto para Proteger suas Transações?
              </h2>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Junte-se à nossa plataforma beta e experimente a próxima geração de 
                ordenação justa de transações no Ethereum.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/dashboard">
                  <Button size="lg" className="mev-button-primary">
                    Começar Agora
                  </Button>
                </Link>
                <Link href="/whitepaper">
                  <Button variant="outline" size="lg">
                    Ler Whitepaper
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </section>
    </div>
  );
}




