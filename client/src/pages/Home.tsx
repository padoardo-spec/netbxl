/**
 * NetBXL Landing Page - Home
 * Design: Expressionismo Digital Orgânico
 * - Organic flowing forms with structured content
 * - Gradient palette: forest green to ocean blue with coral/yellow accents
 * - Fluid interactions with depth and texture
 */

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { WhatsAppMessages, createFormWhatsAppLink } from "@/lib/whatsapp";
import { MessageCircle, Wifi, Smartphone, CheckCircle, ArrowRight } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [formData, setFormData] = useState({
    wants: "",
    plan: "",
    chips: "",
    portability: "",
    passport: "",
    address: "",
    installation: "",
    agreement: false,
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.agreement) {
      alert("Por favor, confirme que você entende as condições do serviço.");
      return;
    }
    const whatsappUrl = createFormWhatsAppLink(formData);
    window.open(whatsappUrl, "_blank");
  };

  const scrollToPricing = () => {
    document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative overflow-hidden bg-cover bg-center py-20 md:py-32"
        style={{
          backgroundImage: `url('https://private-us-east-1.manuscdn.com/sessionFile/XM00werBAIUqRcu7Owv6wr/sandbox/CzxZ1TnR8qbaglnUl0zJdh-img-1_1770681198000_na1fn_bmV0YnhsLWhlcm8tYmc.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvWE0wMHdlckJBSVVxUmN1N093djZ3ci9zYW5kYm94L0N6eFoxVG5SOHFiYWdsblVsMHpKZGgtaW1nLTFfMTc3MDY4MTE5ODAwMF9uYTFmbl9ibVYwWW5oc0xXaGxjbTh0WW1jLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=qBEn7Htk6s5wgcZ6R-JD3xOwqlOLb3t9Rlwfi35z2oTkI3ApNQRL-YCjV-1dfjRFtUUrQu1KtIjmrJyq9LudT5zu9j9wZLGPDoorzUg0fBgGGZhze54CiDXGLgu34jR137W5EkkZOEf6CDfKmzP~VFxHdy8L0KmudD9GH9KNnaLJm9Hvr9vIWbrnLrbd8BONVJFgCCR6Pp6~APQ134GYgizMCj5YBaWdPgdY5iI-9EgWHlwcAWsYKw3yRtTnFVr5KvqFSNH-dP5LySEyoWRCu4HGgqqJSAkdfOGKz54lPVOWonq4h6gQ6Nsw9xL4GIWHIEX3dPsRGk6BM2snel8oSg__')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/70 to-transparent"></div>
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <div className="mb-6">
              <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-3 tracking-tight">
                NetBXL
              </h1>
              <p className="text-xl md:text-2xl text-white/90 font-medium">
                Internet e chip com passaporte brasileiro.
              </p>
            </div>

            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
              Internet + Chip na Bélgica, sem complicação.
            </h2>

            <p className="text-lg md:text-xl text-white/95 mb-4 font-medium">
              Sou intermediador comercial: te oriento e faço o contrato. Não sou suporte 24h.
            </p>

            <p className="text-base md:text-lg text-white/85 mb-8">
              Atendimento: 10h – 18h | Base: Bruxelas | Atendo toda a Bélgica
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={scrollToPricing}
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-lg px-8 py-6 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-105"
              >
                Ver preços
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                asChild
                variant="outline"
                className="bg-white/95 hover:bg-white text-primary border-2 border-white font-semibold text-lg px-8 py-6 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-105"
              >
                <a href={WhatsAppMessages.hero()} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Falar no WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Offer Hook Section */}
      <section className="py-16 md:py-24 bg-gradient-warm relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://private-us-east-1.manuscdn.com/sessionFile/XM00werBAIUqRcu7Owv6wr/sandbox/CzxZ1TnR8qbaglnUl0zJdh-img-4_1770681197000_na1fn_bmV0YnhsLWN0YS1wYXR0ZXJu.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvWE0wMHdlckJBSVVxUmN1N093djZ3ci9zYW5kYm94L0N6eFoxVG5SOHFiYWdsblVsMHpKZGgtaW1nLTRfMTc3MDY4MTE5NzAwMF9uYTFmbl9ibVYwWW5oc0xXTjBZUzF3WVhSMFpYSnUucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=AEXeeFUYIWl-JtCF-67Oua4iKeKFjXak1fIb1i~h3VZIhIcmJBGbFus8A05cyAr6hFQcQhtzdYVE9~ONRiPijhIokTZJDFblmdwR7~IDcDr8PpaNRJnRf6hXmeoFD5ZEhjOFO2pWS1Gq3AlkiX~vlh7IbmM4d93ip7wy8G7fAuK~FwCgqqXw8ATA0~q5ZVo4IGxXGjR-B2uDb0zeJh-N2CevP~Qp0H4M1w5esh11W7batT6F7Fc5by5-dqf10NKwMeqjanDxImmRUFIYoza9-lKA0gcdeo02VJGnRYR4aPF9AxpzZ57I7IWls~jxuEqcip4W1Ifq1uWkclYfX5bMLg__')`,
          }}
        ></div>
        <div className="container relative z-10">
          <Card className="max-w-4xl mx-auto border-4 border-white shadow-2xl rounded-3xl overflow-hidden">
            <CardHeader className="bg-white/95 text-center pb-6">
              <div className="inline-block bg-accent text-accent-foreground px-6 py-2 rounded-full text-sm font-bold mb-4 mx-auto">
                OFERTA DO MOMENTO
              </div>
              <CardTitle className="text-4xl md:text-5xl font-extrabold text-primary mb-3">
                Giga Internet: €49/mês por 12 meses
              </CardTitle>
              <CardDescription className="text-xl text-foreground/80 font-medium">
                Antes €68/mês — você economiza €19/mês durante 12 meses.
              </CardDescription>
              <p className="text-sm text-muted-foreground mt-2">
                Condições podem mudar — confirme comigo no WhatsApp.
              </p>
            </CardHeader>
            <CardContent className="bg-white/95 pt-6 pb-8">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-primary mb-4 flex items-center">
                  <Wifi className="mr-3 h-6 w-6 text-accent" />
                  Instalação
                </h3>
                <div className="space-y-3 text-foreground/90">
                  <p className="flex items-start">
                    <CheckCircle className="mr-3 h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                    <span>
                      Possibilidade de instalação gratuita se você tiver WallBox Orange/Voo (ou cabos). Envie uma foto
                      para confirmar.
                    </span>
                  </p>
                  <p className="flex items-start">
                    <CheckCircle className="mr-3 h-5 w-5 text-secondary mt-0.5 flex-shrink-0" />
                    <span>Se houver cobrança, o técnico informa no local (normalmente €39).</span>
                  </p>
                </div>
              </div>
              <Button
                size="lg"
                asChild
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-xl py-7 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-105"
              >
                <a href={WhatsAppMessages.offerGigaInternet()} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-3 h-6 w-6" />
                  Quero aproveitar a oferta
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Pricing Tables Section */}
      <section id="pricing" className="py-16 md:py-24 bg-background relative">
        <div
          className="absolute top-0 right-0 w-96 h-96 opacity-10 bg-contain bg-no-repeat"
          style={{
            backgroundImage: `url('https://private-us-east-1.manuscdn.com/sessionFile/XM00werBAIUqRcu7Owv6wr/sandbox/CzxZ1TnR8qbaglnUl0zJdh_1770681204352_na1fn_bmV0YnhsLXByaWNpbmctYWNjZW50.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvWE0wMHdlckJBSVVxUmN1N093djZ3ci9zYW5kYm94L0N6eFoxVG5SOHFiYWdsblVsMHpKZGhfMTc3MDY4MTIwNDM1Ml9uYTFmbl9ibVYwWW5oc0xYQnlhV05wYm1jdFlXTmpaVzUwLnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=fLVvSmbe0GwlNQ~aXldxxx1RpAJjsceN1AQlIHxUzzKqM58Y58cpGrzWvn4lQWjOTaYwncLZ8pJmUVQPLFapiv6ojcRtYvDUC9qP3794byJ8d~7xywkXHcI2so2Vj0NLWCxEWpgqUkbR5Khie0ph~pQokctcw6nuUlhfhgl1gNbkaFnMYA8yskGbntodsPU~rl1~Xv9sjQM0i-ckCLGgOlu~81Dp174QZrcKBcBlsK69g-5fYiIMEQr-0Vt1mpByE7sSZmXBqsBJLjWog4iUo-uBLFrRUmymAep1o7Z3ySOCU6ERJCL5Ma57xIZqeRnmCFgQaCX9zg81JwCNQbd3tg__')`,
          }}
        ></div>
        <div className="container relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-extrabold text-primary mb-4">Planos e Preços</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Escolha o plano ideal para você. Preços claros, sem surpresas.
            </p>
          </div>

          {/* Table A: Chips WITHOUT Wi-Fi */}
          <div className="mb-16">
            <div className="bg-card rounded-3xl shadow-xl overflow-hidden border-2 border-border">
              <div className="bg-gradient-organic p-6 text-center">
                <h3 className="text-3xl font-bold text-white flex items-center justify-center">
                  <Smartphone className="mr-3 h-8 w-8" />
                  Chips fora do pacote Wi-Fi (somente móvel)
                </h3>
              </div>
              <div className="p-6 md:p-8">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b-2 border-border">
                        <th className="text-left py-4 px-4 font-bold text-lg text-foreground">Plano</th>
                        <th className="text-center py-4 px-4 font-bold text-lg text-foreground">1 chip</th>
                        <th className="text-center py-4 px-4 font-bold text-lg text-foreground">2+ chips</th>
                        <th className="text-center py-4 px-4 font-bold text-lg text-foreground">Ação</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-border hover:bg-muted/50 transition-colors">
                        <td className="py-5 px-4 font-semibold text-foreground">70GB</td>
                        <td className="py-5 px-4 text-center text-lg font-bold text-primary">€23</td>
                        <td className="py-5 px-4 text-center text-lg font-bold text-accent">€21/chip</td>
                        <td className="py-5 px-4 text-center">
                          <Button
                            size="sm"
                            asChild
                            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl font-semibold"
                          >
                            <a
                              href={WhatsAppMessages.chipWithoutWifi("70GB", "(informar quantidade)")}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Quero este plano
                            </a>
                          </Button>
                        </td>
                      </tr>
                      <tr className="border-b border-border hover:bg-muted/50 transition-colors">
                        <td className="py-5 px-4 font-semibold text-foreground">140GB</td>
                        <td className="py-5 px-4 text-center text-lg font-bold text-primary">€29</td>
                        <td className="py-5 px-4 text-center text-lg font-bold text-accent">€26,5/chip</td>
                        <td className="py-5 px-4 text-center">
                          <Button
                            size="sm"
                            asChild
                            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl font-semibold"
                          >
                            <a
                              href={WhatsAppMessages.chipWithoutWifi("140GB", "(informar quantidade)")}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Quero este plano
                            </a>
                          </Button>
                        </td>
                      </tr>
                      <tr className="hover:bg-muted/50 transition-colors">
                        <td className="py-5 px-4 font-semibold text-foreground">
                          <div className="flex items-center gap-2">
                            Ilimitado
                            <span className="inline-block bg-accent text-accent-foreground text-xs font-bold px-2 py-1 rounded-full">Mais requisitado</span>
                          </div>
                        </td>
                        <td className="py-5 px-4 text-center text-lg font-bold text-primary">€40</td>
                        <td className="py-5 px-4 text-center text-lg font-bold text-accent">€37/chip</td>
                        <td className="py-5 px-4 text-center">
                          <Button
                            size="sm"
                            asChild
                            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl font-semibold"
                          >
                            <a
                              href={WhatsAppMessages.chipWithoutWifi("Ilimitado", "(informar quantidade)")}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Quero este plano
                            </a>
                          </Button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="mt-8 bg-muted/50 rounded-2xl p-6">
                  <h4 className="font-bold text-lg text-foreground mb-3">Exemplos rápidos:</h4>
                  <ul className="space-y-2 text-foreground/90">
                    <li>• 70GB (2 chips): €21 × 2 = €42/mês</li>
                    <li>• 140GB (2 chips): €26,5 × 2 = €53/mês</li>
                    <li>• Ilimitado (2 chips): €37 × 2 = €74/mês</li>
                  </ul>
                  <p className="text-sm text-muted-foreground mt-4">
                    Após a franquia, a internet continua funcionando com velocidade reduzida.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Table B: Chips WITH Wi-Fi */}
          <div>
            <div className="bg-card rounded-3xl shadow-xl overflow-hidden border-2 border-accent">
              <div className="bg-gradient-warm p-6 text-center">
                <h3 className="text-3xl font-bold text-white flex items-center justify-center">
                  <Wifi className="mr-3 h-8 w-8" />
                  Chips dentro do pacote Wi-Fi (Giga Internet + móvel)
                </h3>
              </div>
              <div className="p-6 md:p-8">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b-2 border-border">
                        <th className="text-left py-4 px-4 font-bold text-lg text-foreground">Plano</th>
                        <th className="text-center py-4 px-4 font-bold text-lg text-foreground">Wi-Fi + 1 chip</th>
                        <th className="text-center py-4 px-4 font-bold text-lg text-foreground">Wi-Fi + 2+ chips</th>
                        <th className="text-center py-4 px-4 font-bold text-lg text-foreground">Ação</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-border hover:bg-muted/50 transition-colors">
                        <td className="py-5 px-4 font-semibold text-foreground">70GB</td>
                        <td className="py-5 px-4 text-center text-lg font-bold text-primary">€17</td>
                        <td className="py-5 px-4 text-center text-lg font-bold text-accent">€15/chip</td>
                        <td className="py-5 px-4 text-center">
                          <Button
                            size="sm"
                            asChild
                            className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-xl font-semibold"
                          >
                            <a
                              href={WhatsAppMessages.chipWithWifi("70GB", "(informar quantidade)")}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Quero este plano
                            </a>
                          </Button>
                        </td>
                      </tr>
                      <tr className="border-b border-border hover:bg-muted/50 transition-colors">
                        <td className="py-5 px-4 font-semibold text-foreground">140GB</td>
                        <td className="py-5 px-4 text-center text-lg font-bold text-primary">€22,5</td>
                        <td className="py-5 px-4 text-center text-lg font-bold text-accent">€20/chip</td>
                        <td className="py-5 px-4 text-center">
                          <Button
                            size="sm"
                            asChild
                            className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-xl font-semibold"
                          >
                            <a
                              href={WhatsAppMessages.chipWithWifi("140GB", "(informar quantidade)")}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Quero este plano
                            </a>
                          </Button>
                        </td>
                      </tr>
                      <tr className="hover:bg-muted/50 transition-colors">
                        <td className="py-5 px-4 font-semibold text-foreground">
                          <div className="flex items-center gap-2">
                            Ilimitado
                            <span className="inline-block bg-accent text-accent-foreground text-xs font-bold px-2 py-1 rounded-full">Mais requisitado</span>
                          </div>
                        </td>
                        <td className="py-5 px-4 text-center text-lg font-bold text-primary">€33</td>
                        <td className="py-5 px-4 text-center text-lg font-bold text-accent">€30/chip</td>
                        <td className="py-5 px-4 text-center">
                          <Button
                            size="sm"
                            asChild
                            className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-xl font-semibold"
                          >
                            <a
                              href={WhatsAppMessages.chipWithWifi("Ilimitado", "(informar quantidade)")}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Quero este plano
                            </a>
                          </Button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="mt-8 bg-muted/50 rounded-2xl p-6">
                  <h4 className="font-bold text-lg text-foreground mb-3">Exemplos rápidos (TOTAL durante a promoção do Wi-Fi):</h4>
                  <ul className="space-y-2 text-foreground/90">
                    <li>• Wi-Fi Giga Internet (promo): €49/mês (12 meses) — de €68 por €49</li>
                    <li>• Wi-Fi + 70GB (2 chips): €49 + (€15 × 2) = €79/mês</li>
                    <li>• Wi-Fi + 140GB (2 chips): €49 + (€20 × 2) = €89/mês</li>
                    <li>• Wi-Fi + Ilimitado (2 chips): €49 + (€30 × 2) = €109/mês</li>
                  </ul>
                  <p className="text-sm text-muted-foreground mt-4">Obs: Wi-Fi é 1 por casa (valor fixo). Chips são por linha.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lead Qualification Form Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-4xl md:text-5xl font-extrabold text-primary mb-4">
                Envie suas informações
              </h2>
              <p className="text-xl text-muted-foreground">
                Preencha o formulário abaixo e envie direto para o WhatsApp. Isso acelera o atendimento e reduz dúvidas.
              </p>
            </div>

            <Card className="rounded-3xl shadow-xl border-2 border-border">
              <CardContent className="p-6 md:p-8">
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  {/* O que você quer */}
                  <div>
                    <Label className="text-base font-semibold mb-3 block">O que você quer?</Label>
                    <RadioGroup
                      value={formData.wants}
                      onValueChange={(value) => setFormData({ ...formData, wants: value })}
                      required
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="Chip" id="wants-chip" />
                        <Label htmlFor="wants-chip" className="cursor-pointer">
                          Chip
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="Wi-Fi residencial" id="wants-wifi" />
                        <Label htmlFor="wants-wifi" className="cursor-pointer">
                          Wi-Fi residencial
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="Ambos" id="wants-both" />
                        <Label htmlFor="wants-both" className="cursor-pointer">
                          Ambos
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Quantos chips */}
                  <div>
                    <Label htmlFor="chips" className="text-base font-semibold mb-2 block">
                      Quantos chips?
                    </Label>
                    <Select value={formData.chips} onValueChange={(value) => setFormData({ ...formData, chips: value })} required>
                      <SelectTrigger id="chips" className="rounded-xl">
                        <SelectValue placeholder="Selecione" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1</SelectItem>
                        <SelectItem value="2">2</SelectItem>
                        <SelectItem value="3">3</SelectItem>
                        <SelectItem value="4+">4+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Escolha do chip */}
                  <div>
                    <Label htmlFor="plan" className="text-base font-semibold mb-2 block">
                      Escolha do chip
                    </Label>
                    <Select value={formData.plan} onValueChange={(value) => setFormData({ ...formData, plan: value })} required>
                      <SelectTrigger id="plan" className="rounded-xl">
                        <SelectValue placeholder="Selecione" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="70GB">70GB</SelectItem>
                        <SelectItem value="140GB">140GB</SelectItem>
                        <SelectItem value="Ilimitado">Ilimitado</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Portabilidade */}
                  <div>
                    <Label htmlFor="portability" className="text-base font-semibold mb-2 block">
                      Você quer manter seu número +32 atual (portabilidade)?
                    </Label>
                    <Select
                      value={formData.portability}
                      onValueChange={(value) => setFormData({ ...formData, portability: value })}
                      required
                    >
                      <SelectTrigger id="portability" className="rounded-xl">
                        <SelectValue placeholder="Selecione" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Sim">Sim</SelectItem>
                        <SelectItem value="Não">Não</SelectItem>
                        <SelectItem value="Ainda não sei">Ainda não sei</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Passaporte brasileiro */}
                  <div>
                    <Label htmlFor="passport" className="text-base font-semibold mb-2 block">
                      Tenho passaporte brasileiro
                    </Label>
                    <Select
                      value={formData.passport}
                      onValueChange={(value) => setFormData({ ...formData, passport: value })}
                      required
                    >
                      <SelectTrigger id="passport" className="rounded-xl">
                        <SelectValue placeholder="Selecione" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Sim">Sim</SelectItem>
                        <SelectItem value="Não">Não</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Endereço */}
                  <div>
                    <Label htmlFor="address" className="text-base font-semibold mb-2 block">
                      Endereço (rua e cidade)
                    </Label>
                    <Input
                      id="address"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      placeholder="Ex: Rue de la Loi 16, Bruxelas"
                      className="rounded-xl"
                      required
                    />
                  </div>

                  {/* Instalação */}
                  <div>
                    <Label htmlFor="installation" className="text-base font-semibold mb-2 block">
                      Instalação: tenho WallBox/cabos? (posso enviar foto)
                    </Label>
                    <Textarea
                      id="installation"
                      value={formData.installation}
                      onChange={(e) => setFormData({ ...formData, installation: e.target.value })}
                      placeholder="Opcional: descreva se tem WallBox/cabos ou deixe em branco"
                      className="rounded-xl"
                      rows={3}
                    />
                  </div>

                  {/* Agreement checkbox */}
                  <div className="flex items-start space-x-3 bg-muted/50 p-4 rounded-xl">
                    <Checkbox
                      id="agreement"
                      checked={formData.agreement}
                      onCheckedChange={(checked) => setFormData({ ...formData, agreement: checked as boolean })}
                      required
                    />
                    <Label htmlFor="agreement" className="text-sm leading-relaxed cursor-pointer">
                      Entendo que a NetBXL é intermediação comercial (não é suporte 24h) e que ativação com passaporte
                      pode levar até 10 dias.
                    </Label>
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-xl py-7 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-105"
                  >
                    <MessageCircle className="mr-3 h-6 w-6" />
                    Enviar no WhatsApp
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-extrabold text-primary mb-4">Como funciona</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              { step: "1", title: "Você escolhe o plano no site", icon: "📋" },
              { step: "2", title: "Você me chama no WhatsApp", icon: "💬" },
              { step: "3", title: "Envia os dados necessários", icon: "📄" },
              { step: "4", title: "Recebe confirmação e acompanha a ativação", icon: "✅" },
            ].map((item) => (
              <Card key={item.step} className="text-center rounded-3xl shadow-lg border-2 border-border hover:border-accent transition-all hover:scale-105">
                <CardContent className="p-6">
                  <div className="text-5xl mb-4">{item.icon}</div>
                  <div className="text-3xl font-bold text-accent mb-3">{item.step}</div>
                  <p className="text-base font-medium text-foreground">{item.title}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-extrabold text-primary mb-4">Perguntas Frequentes</h2>
              <p className="text-xl text-muted-foreground">
                Entenda melhor o serviço e o que posso fazer por você.
              </p>
            </div>

            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="item-1" className="bg-card rounded-2xl px-6 border-2 border-border">
                <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                  Você é suporte oficial?
                </AccordionTrigger>
                <AccordionContent className="text-base text-foreground/90">
                  Não. A NetBXL é intermediação comercial: eu te oriento e faço o contrato.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2" className="bg-card rounded-2xl px-6 border-2 border-border">
                <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                  Você atende 24h?
                </AccordionTrigger>
                <AccordionContent className="text-base text-foreground/90">
                  Não. Atendimento das 10h às 18h, por ordem de chegada.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="bg-card rounded-2xl px-6 border-2 border-border">
                <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                  Em que você pode ajudar?
                </AccordionTrigger>
                <AccordionContent className="text-base text-foreground/90">
                  Explicar planos e condições, comparar opções (70GB/140GB/Ilimitado, com/sem Wi-Fi), orientar leitura
                  básica de fatura e funcionamento do serviço, e acompanhar status inicial quando possível.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4" className="bg-card rounded-2xl px-6 border-2 border-border">
                <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                  O que você não consegue fazer?
                </AccordionTrigger>
                <AccordionContent className="text-base text-foreground/90">
                  Cancelamentos em nome do cliente, assuntos de faturamento/ajustes internos, ligar para a operadora em
                  seu nome, e acelerar ativação/processamento.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5" className="bg-card rounded-2xl px-6 border-2 border-border">
                <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                  Ativação com passaporte demora?
                </AccordionTrigger>
                <AccordionContent className="text-base text-foreground/90">
                  Pedidos com passaporte brasileiro podem levar até 10 dias ÚTEIS para ativação. Fins de semana e feriados não contam. Isso depende do processamento interno e não é possível acelerar.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-6" className="bg-card rounded-2xl px-6 border-2 border-border">
                <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                  Posso manter meu número +32 (portabilidade)?
                </AccordionTrigger>
                <AccordionContent className="text-base text-foreground/90">
                  Sim. A portabilidade é totalmente possível e é uma ótima opção para manter seu número atual +32.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-7" className="bg-card rounded-2xl px-6 border-2 border-border">
                <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                  A portabilidade interfere no tempo de ativação?
                </AccordionTrigger>
                <AccordionContent className="text-base text-foreground/90">
                  Na maioria dos casos, a portabilidade acontece sem problemas, mas pode adicionar um tempo extra
                  dependendo do processamento. Se você tiver urgência, eu te explico a melhor opção no WhatsApp.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-8" className="bg-card rounded-2xl px-6 border-2 border-border">
                <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                  O que preciso para fazer a portabilidade?
                </AccordionTrigger>
                <AccordionContent className="text-base text-foreground/90">
                  Normalmente preciso do seu número atual +32 e algumas informações da linha atual para solicitar a
                  portabilidade. Me chame no WhatsApp e eu confirmo exatamente o que é necessário no seu caso.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-9" className="bg-card rounded-2xl px-6 border-2 border-border">
                <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                  Meu problema não é contratação. O que eu faço?
                </AccordionTrigger>
                <AccordionContent className="text-base text-foreground/90">
                  Para suporte técnico, faturamento, cancelamentos e solicitações internas: ligue 5000.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-10" className="bg-card rounded-2xl px-6 border-2 border-border">
                <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                  Eu pago para a NetBXL?
                </AccordionTrigger>
                <AccordionContent className="text-base text-foreground/90">
                  Não. Eu não recebo dinheiro do cliente. As faturas são pagas diretamente para a operadora, pelos canais oficiais.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-11" className="bg-card rounded-2xl px-6 border-2 border-border">
                <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                  Como acompanho consumo e faturas?
                </AccordionTrigger>
                <AccordionContent className="text-base text-foreground/90">
                  Após a ativação, você pode baixar o aplicativo oficial da operadora para acompanhar consumo, faturas e pagamentos.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-12" className="bg-card rounded-2xl px-6 border-2 border-border">
                <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                  Chip físico chega como?
                </AccordionTrigger>
                <AccordionContent className="text-base text-foreground/90">
                  Se você optar por chip físico, ele é enviado para o seu endereço via Bpost.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-13" className="bg-card rounded-2xl px-6 border-2 border-border">
                <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                  O que é eSIM e como funciona?
                </AccordionTrigger>
                <AccordionContent className="text-base text-foreground/90">
                  eSIM é um chip digital (sem plástico). Quando o pedido é ativado, você recebe um QR Code por e-mail. Basta escanear com o celular para vincular automaticamente a linha ao aparelho.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-14" className="bg-card rounded-2xl px-6 border-2 border-border">
                <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                  Como ativar o eSIM?
                </AccordionTrigger>
                <AccordionContent className="text-base text-foreground/90">
                  Após receber o QR Code por e-mail: abra as configurações do celular → dados móveis/linha móvel → adicionar eSIM → escanear QR Code → seguir as instruções na tela.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-15" className="bg-card rounded-2xl px-6 border-2 border-border">
                <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                  Meu aparelho funciona com eSIM?
                </AccordionTrigger>
                <AccordionContent className="text-base text-foreground/90">
                  <div className="space-y-2">
                    <p>Para saber se seu celular é compatível com eSIM:</p>
                    <ul className="list-disc list-inside space-y-1 text-foreground/90">
                      <li>Disque *#06# no teclado de chamadas; se aparecer um número EID (Embedded Identity Document), seu aparelho é compatível.</li>
                      <li>Ou procure por 'Adicionar eSIM' nas configurações de dados móveis.</li>
                      <li>Você também pode verificar o modelo no site do fabricante.</li>
                    </ul>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* Footer CTA Section */}
      <section
        className="py-16 md:py-24 bg-gradient-organic relative overflow-hidden"
        style={{
          backgroundImage: `url('https://private-us-east-1.manuscdn.com/sessionFile/XM00werBAIUqRcu7Owv6wr/sandbox/CzxZ1TnR8qbaglnUl0zJdh-img-3_1770681202000_na1fn_bmV0YnhsLXdpZmktaWxsdXN0cmF0aW9u.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvWE0wMHdlckJBSVVxUmN1N093djZ3ci9zYW5kYm94L0N6eFoxVG5SOHFiYWdsblVsMHpKZGgtaW1nLTNfMTc3MDY4MTIwMjAwMF9uYTFmbl9ibVYwWW5oc0xYZHBabWt0YVd4c2RYTjBjbUYwYVc5dS5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=a~R8W2U25XXW3vzIyI391YdFxzIL20ZghQ1Bw9mqD40xZlPMljvJG8xA4P4ci-sEm0UYPiDA1zXyD5EbyUcmLAgEX4p6ngmhSewesg~ADbzgeqwg7IRTRpHVuCfBVh096cSm5N5~xpQz20Q8aLatO0V7zYlwo8bbaF9IaQmy~5VAWgtHK7rO6lfiIqCUfPAmIfExvKCrd84hISO9jsA0ANAUCo9pcceacfqgnf9XzMVteP3t-3of1sF65Oit7vm4wTj9ZnvH1qRYHg1bOiOGqpnA5PNVEJtI4TmjGsIlQJae1XyFGls7L8YneCte3uAyLxmypfjT-Bdd07n2GdJAIw__')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-primary/80"></div>
        <div className="container relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Pronto para ter internet e chip na Bélgica?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Entre em contato agora pelo WhatsApp e vamos resolver juntos!
          </p>
          <Button
            size="lg"
            asChild
            className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-xl px-10 py-7 rounded-2xl shadow-2xl hover:shadow-3xl transition-all hover:scale-110"
          >
            <a href={WhatsAppMessages.generic()} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-3 h-7 w-7" />
              Falar no WhatsApp
            </a>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t-2 border-border py-8">
        <div className="container text-center">
          <p className="text-foreground/80 mb-2">
            NetBXL = intermediação comercial. Não realizo suporte técnico nem faturamento.
          </p>
          <p className="text-muted-foreground text-sm">Suporte oficial: ligue 5000</p>
        </div>
      </footer>
    </div>
  );
}
