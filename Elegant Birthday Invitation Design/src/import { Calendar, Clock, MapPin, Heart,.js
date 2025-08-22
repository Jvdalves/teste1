import { Calendar, Clock, MapPin, Heart, Star, Users, MessageCircle, Navigation, Gift, Sparkles } from 'lucide-react';
import { Button } from './components/ui/button';

export default function App() {
  const handleWhatsApp = () => {
    window.open('https://wa.me/5511999999999?text=Confirmo%20presença%20na%20festa%20da%20Ieda%20Maria', '_blank');
  };

  const handleMaps = () => {
    window.open('https://maps.google.com/?q=Olho+d\'Água,+Moju,+PA', '_blank');
  };

  return (
    <>
      {/* Google Fonts */}
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Great+Vibes:wght@400&family=Inter:wght@400;500;600;700&family=Dancing+Script:wght@400;700&display=swap" rel="stylesheet" />
      
      <div className="min-h-screen relative overflow-hidden" style={{ backgroundColor: '#0a0a0a' }}>
        
        {/* HERO SECTION */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Advanced Background */}
          <div 
            className="absolute inset-0"
            style={{
              background: `
                radial-gradient(circle at 20% 80%, rgba(139, 92, 246, 0.15) 0%, transparent 50%),
                radial-gradient(circle at 80% 20%, rgba(236, 72, 153, 0.15) 0%, transparent 50%),
                radial-gradient(circle at 40% 40%, rgba(251, 191, 36, 0.1) 0%, transparent 50%),
                linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 30%, #16213e 60%, #0a0a0a 100%)
              `
            }}
          />

          {/* Advanced Particle System */}
          <div className="absolute inset-0">
            {/* Large floating orbs */}
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={`orb-${i}`}
                className="absolute rounded-full opacity-20"
                style={{
                  width: `${60 + Math.random() * 40}px`,
                  height: `${60 + Math.random() * 40}px`,
                  background: `radial-gradient(circle, ${
                    ['#fbbf24', '#ec4899', '#8b5cf6', '#3b82f6'][i % 4]
                  } 0%, transparent 70%)`,
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  filter: 'blur(20px)',
                  animation: `float ${4 + Math.random() * 2}s ease-in-out infinite alternate`,
                  animationDelay: `${Math.random() * 2}s`
                }}
              />
            ))}
            
            {/* Small sparkles */}
            {Array.from({ length: 100 }).map((_, i) => (
              <div
                key={`sparkle-${i}`}
                className="absolute rounded-full opacity-60"
                style={{
                  width: `${1 + Math.random() * 3}px`,
                  height: `${1 + Math.random() * 3}px`,
                  backgroundColor: ['#fbbf24', '#ec4899', '#8b5cf6', '#ffffff'][i % 4],
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
                  animationDelay: `${Math.random() * 2}s`
                }}
              />
            ))}
          </div>

          {/* Advanced Geometric Shapes */}
          <div className="absolute top-20 left-20 w-32 h-32 opacity-10">
            <div 
              className="w-full h-full border-2 rotate-45"
              style={{
                borderColor: '#8b5cf6',
                background: 'linear-gradient(45deg, transparent 40%, rgba(139, 92, 246, 0.1) 50%, transparent 60%)',
                animation: 'rotate 20s linear infinite'
              }}
            />
          </div>
          <div className="absolute bottom-32 right-32 w-40 h-40 opacity-10">
            <div 
              className="w-full h-full rounded-full border-2"
              style={{
                borderColor: '#ec4899',
                background: 'radial-gradient(circle, rgba(236, 72, 153, 0.1) 30%, transparent 70%)',
                animation: 'pulse 4s ease-in-out infinite'
              }}
            />
          </div>
          <div className="absolute top-1/3 right-20 w-24 h-24 opacity-15">
            <div 
              className="w-full h-full rotate-12"
              style={{
                background: 'linear-gradient(135deg, #fbbf24 0%, #ec4899 100%)',
                clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
                animation: 'float 6s ease-in-out infinite alternate'
              }}
            />
          </div>

          {/* Main content */}
          <div className="relative z-10 text-center max-w-5xl mx-auto px-8">
            {/* Premium Age Badge */}
            <div className="flex justify-center mb-12">
              <div className="relative group">
                {/* Outer glow ring */}
                <div 
                  className="absolute -inset-4 rounded-full opacity-50 blur-xl"
                  style={{
                    background: 'conic-gradient(from 0deg, #fbbf24, #ec4899, #8b5cf6, #3b82f6, #fbbf24)',
                    animation: 'rotate 10s linear infinite'
                  }}
                />
                
                {/* Middle ring */}
                <div 
                  className="absolute -inset-2 rounded-full border-2 opacity-60"
                  style={{
                    borderColor: 'transparent',
                    background: 'conic-gradient(from 0deg, #fbbf24, #ec4899, #8b5cf6, #3b82f6, #fbbf24) border-box',
                    mask: 'linear-gradient(white 0 0) padding-box, linear-gradient(white 0 0)',
                    maskComposite: 'xor',
                    animation: 'rotate 8s linear infinite reverse'
                  }}
                />

                {/* Main badge */}
                <div 
                  className="relative w-40 h-40 rounded-full flex items-center justify-center border-4 shadow-2xl group-hover:scale-105 transition-all duration-500"
                  style={{ 
                    background: `
                      radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.3) 0%, transparent 50%),
                      linear-gradient(135deg, #fbbf24 0%, #f59e0b 50%, #ec4899 100%)
                    `,
                    borderColor: 'rgba(255, 255, 255, 0.3)',
                    boxShadow: `
                      0 0 60px rgba(251, 191, 36, 0.4),
                      0 0 120px rgba(236, 72, 153, 0.2),
                      inset 0 2px 10px rgba(255, 255, 255, 0.2)
                    `
                  }}
                >
                  {/* Inner shine effect */}
                  <div 
                    className="absolute inset-2 rounded-full opacity-30"
                    style={{
                      background: 'linear-gradient(45deg, transparent 30%, rgba(255, 255, 255, 0.5) 50%, transparent 70%)',
                      animation: 'shimmer 3s ease-in-out infinite'
                    }}
                  />
                  
                  <span 
                    className="relative text-7xl font-bold z-10"
                    style={{ 
                      fontFamily: 'Playfair Display, serif',
                      color: '#1a1a2e',
                      textShadow: '0 2px 4px rgba(0, 0, 0, 0.3), 0 0 20px rgba(255, 255, 255, 0.5)',
                      animation: 'glow 2s ease-in-out infinite alternate'
                    }}
                  >
                    44
                  </span>

                  {/* Sparkle effects around badge */}
                  {Array.from({ length: 12 }).map((_, i) => (
                    <div
                      key={`badge-sparkle-${i}`}
                      className="absolute w-2 h-2 rounded-full opacity-80"
                      style={{
                        backgroundColor: '#ffffff',
                        left: `${50 + 35 * Math.cos((i * 30) * Math.PI / 180)}%`,
                        top: `${50 + 35 * Math.sin((i * 30) * Math.PI / 180)}%`,
                        transform: 'translate(-50%, -50%)',
                        animation: `sparkle ${1 + Math.random()}s ease-in-out infinite`,
                        animationDelay: `${i * 0.1}s`
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Enhanced Main Title */}
            <div className="relative mb-8">
              <h1 
                className="text-9xl font-bold tracking-wide relative z-10"
                style={{ 
                  fontFamily: 'Playfair Display, serif',
                  background: `
                    linear-gradient(135deg, 
                      #fbbf24 0%, 
                      #f59e0b 25%, 
                      #ec4899 50%, 
                      #8b5cf6 75%, 
                      #3b82f6 100%
                    )
                  `,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  backgroundSize: '200% 200%',
                  animation: 'gradientShift 8s ease-in-out infinite',
                  textShadow: '0 0 60px rgba(251, 191, 36, 0.3)'
                }}
              >
                Ieda Maria
              </h1>
              
              {/* Title glow effect */}
              <div 
                className="absolute inset-0 text-9xl font-bold tracking-wide opacity-30 blur-sm"
                style={{ 
                  fontFamily: 'Playfair Display, serif',
                  color: '#fbbf24',
                  zIndex: -1
                }}
              >
                Ieda Maria
              </div>
            </div>

            {/* Enhanced Subtitle */}
            <div className="relative mb-16">
              <p 
                className="text-2xl leading-relaxed max-w-4xl mx-auto opacity-90"
                style={{ 
                  fontFamily: 'Inter, sans-serif',
                  color: '#e2e8f0',
                  textShadow: '0 2px 10px rgba(0, 0, 0, 0.5)'
                }}
              >
                Celebrando uma vida repleta de alegria, amor e momentos inesquecíveis
              </p>
              
              {/* Decorative underline */}
              <div className="flex justify-center mt-6">
                <div 
                  className="w-32 h-1 rounded-full opacity-60"
                  style={{
                    background: 'linear-gradient(90deg, transparent, #fbbf24, #ec4899, #8b5cf6, transparent)',
                    animation: 'pulse 3s ease-in-out infinite'
                  }}
                />
              </div>
            </div>

            {/* Premium Date and Time Display */}
            <div className="flex items-center justify-center gap-12 text-xl">
              <div className="flex items-center gap-4 p-4 rounded-2xl backdrop-blur-md border border-white/10" 
                   style={{ background: 'rgba(255, 255, 255, 0.05)' }}>
                <div className="p-3 rounded-full" style={{ background: 'linear-gradient(135deg, #fbbf24, #f59e0b)' }}>
                  <Calendar className="w-6 h-6 text-gray-900" />
                </div>
                <div className="text-left">
                  <div style={{ color: '#fbbf24', fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: '500' }}>
                    DATA
                  </div>
                  <div style={{ color: '#ffffff', fontFamily: 'Playfair Display, serif', fontSize: '18px', fontWeight: '600' }}>
                    26 de Agosto
                  </div>
                </div>
              </div>

              <div 
                className="w-3 h-3 rounded-full animate-pulse"
                style={{ backgroundColor: '#ec4899', boxShadow: '0 0 20px #ec4899' }}
              />

              <div className="flex items-center gap-4 p-4 rounded-2xl backdrop-blur-md border border-white/10" 
                   style={{ background: 'rgba(255, 255, 255, 0.05)' }}>
                <div className="p-3 rounded-full" style={{ background: 'linear-gradient(135deg, #ec4899, #be185d)' }}>
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div className="text-left">
                  <div style={{ color: '#ec4899', fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: '500' }}>
                    HORÁRIO
                  </div>
                  <div style={{ color: '#ffffff', fontFamily: 'Playfair Display, serif', fontSize: '18px', fontWeight: '600' }}>
                    20h00
                  </div>
                </div>
              </div>
            </div>

            {/* Floating elements around content */}
            <Sparkles className="absolute top-20 left-10 w-8 h-8 text-yellow-400 opacity-60 animate-pulse" />
            <Sparkles className="absolute bottom-20 right-10 w-6 h-6 text-pink-400 opacity-60 animate-pulse" style={{ animationDelay: '1s' }} />
            <Heart className="absolute top-1/3 left-20 w-6 h-6 text-pink-500 opacity-40 animate-bounce" style={{ animationDelay: '2s' }} />
          </div>

          {/* Advanced CSS Animations */}
          <style jsx>{`
            @keyframes float {
              0% { transform: translateY(0px) rotate(0deg); }
              100% { transform: translateY(-30px) rotate(5deg); }
            }
            @keyframes rotate {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
            @keyframes pulse {
              0%, 100% { opacity: 0.5; transform: scale(1); }
              50% { opacity: 1; transform: scale(1.05); }
            }
            @keyframes twinkle {
              0%, 100% { opacity: 0.3; transform: scale(1); }
              50% { opacity: 1; transform: scale(1.5); }
            }
            @keyframes shimmer {
              0% { transform: translateX(-100%) rotate(45deg); }
              100% { transform: translateX(100%) rotate(45deg); }
            }
            @keyframes glow {
              0% { text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3), 0 0 20px rgba(255, 255, 255, 0.5); }
              100% { text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3), 0 0 40px rgba(255, 255, 255, 0.8); }
            }
            @keyframes sparkle {
              0%, 100% { opacity: 0; transform: scale(0) rotate(0deg); }
              50% { opacity: 1; transform: scale(1) rotate(180deg); }
            }
            @keyframes gradientShift {
              0% { background-position: 0% 50%; }
              50% { background-position: 100% 50%; }
              100% { background-position: 0% 50%; }
            }
          `}</style>
        </section>

        {/* ENHANCED ABOUT SECTION */}
        <section className="py-32 relative" style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f0f23 100%)' }}>
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-5">
            <div style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.3) 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }} className="w-full h-full" />
          </div>

          <div className="max-w-7xl mx-auto px-8 relative z-10">
            <div className="text-center mb-20">
              <h2 
                className="text-7xl font-bold mb-6 relative inline-block"
                style={{ 
                  fontFamily: 'Playfair Display, serif',
                  background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                Quem é Ieda Maria
              </h2>
              <div 
                className="w-24 h-1 mx-auto mt-6 rounded-full"
                style={{ background: 'linear-gradient(90deg, #fbbf24, #ec4899)' }}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              {/* Enhanced left column */}
              <div className="space-y-8">
                <div className="relative p-8 rounded-3xl backdrop-blur-md border border-white/10" 
                     style={{ background: 'rgba(255, 255, 255, 0.03)' }}>
                  <p 
                    className="text-xl leading-relaxed mb-6"
                    style={{ 
                      fontFamily: 'Inter, sans-serif',
                      color: '#e2e8f0'
                    }}
                  >
                    Uma mulher extraordinária que aos 44 anos continua a iluminar a vida de todos ao seu redor com sua energia contagiante, generosidade sem limites e um coração que transborda amor.
                  </p>
                  <p 
                    className="text-xl leading-relaxed"
                    style={{ 
                      fontFamily: 'Inter, sans-serif',
                      color: '#cbd5e1'
                    }}
                  >
                    Ieda Maria é sinônimo de alegria genuína, sabedoria compartilhada e momentos especiais que se transformam em memórias eternas. Sua presença transforma qualquer ambiente em um lugar mais caloroso e acolhedor.
                  </p>
                </div>
              </div>

              {/* Enhanced right column */}
              <div className="relative">
                <div 
                  className="p-10 rounded-3xl border-2 shadow-2xl backdrop-blur-md relative overflow-hidden"
                  style={{ 
                    background: 'linear-gradient(135deg, rgba(251, 191, 36, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)',
                    borderColor: '#fbbf24',
                    boxShadow: '0 0 60px rgba(251, 191, 36, 0.2)'
                  }}
                >
                  {/* Decorative corner elements */}
                  <div className="absolute top-0 right-0 w-20 h-20 opacity-20">
                    <div className="w-full h-full" style={{
                      background: 'radial-gradient(circle, #fbbf24 30%, transparent 70%)',
                      clipPath: 'polygon(0 0, 100% 0, 100% 100%)'
                    }} />
                  </div>

                  <h3 
                    className="text-4xl font-bold mb-8 text-center relative"
                    style={{ 
                      fontFamily: 'Playfair Display, serif',
                      color: '#fbbf24'
                    }}
                  >
                    44 Anos de História
                  </h3>
                  
                  <div className="space-y-8">
                    {[
                      { icon: Heart, color: '#ec4899', text: 'Mãe dedicada e amiga leal' },
                      { icon: Star, color: '#fbbf24', text: 'Inspira todos com sua positividade' },
                      { icon: Users, color: '#8b5cf6', text: 'Une famílias e constrói laços' }
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-6 p-4 rounded-2xl backdrop-blur-sm" 
                           style={{ background: 'rgba(255, 255, 255, 0.05)' }}>
                        <div className="p-4 rounded-full shadow-lg" 
                             style={{ background: `linear-gradient(135deg, ${item.color}, ${item.color}dd)` }}>
                          <item.icon className="w-8 h-8 text-white" />
                        </div>
                        <span className="text-xl font-medium" style={{ color: '#f8fafc', fontFamily: 'Inter, sans-serif' }}>
                          {item.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ENHANCED CELEBRATION DETAILS SECTION */}
        <section className="py-32 relative" style={{ background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)' }}>
          <div className="max-w-7xl mx-auto px-8">
            <div className="text-center mb-20">
              <h2 
                className="text-7xl font-bold mb-6"
                style={{ 
                  fontFamily: 'Playfair Display, serif',
                  background: 'linear-gradient(135deg, #ec4899 0%, #be185d 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                Detalhes da Celebração
              </h2>
              <div 
                className="w-24 h-1 mx-auto mt-6 rounded-full"
                style={{ background: 'linear-gradient(90deg, #ec4899, #8b5cf6)' }}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {[
                { 
                  icon: Calendar, 
                  color: '#fbbf24', 
                  title: 'Data', 
                  main: '26 de Agosto de 2025', 
                  sub: 'Segunda-feira',
                  gradient: 'linear-gradient(135deg, #fbbf24, #f59e0b)'
                },
                { 
                  icon: Clock, 
                  color: '#ec4899', 
                  title: 'Horário', 
                  main: '20h00', 
                  sub: 'Pontualidade é carinho',
                  gradient: 'linear-gradient(135deg, #ec4899, #be185d)'
                },
                { 
                  icon: Gift, 
                  color: '#8b5cf6', 
                  title: 'Dress Code', 
                  main: 'Livre', 
                  sub: 'Traga apenas seu sorriso',
                  gradient: 'linear-gradient(135deg, #8b5cf6, #7c3aed)'
                }
              ].map((item, index) => (
                <div key={index} className="group">
                  <div 
                    className="relative p-10 rounded-3xl border-2 text-center shadow-2xl backdrop-blur-md transition-all duration-500 hover:scale-105 overflow-hidden"
                    style={{ 
                      background: 'rgba(255, 255, 255, 0.03)',
                      borderColor: item.color,
                      boxShadow: `0 0 40px ${item.color}30`
                    }}
                  >
                    {/* Animated background */}
                    <div 
                      className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-500"
                      style={{ background: item.gradient }}
                    />

                    {/* Icon with enhanced styling */}
                    <div className="relative z-10 mb-8">
                      <div 
                        className="w-20 h-20 mx-auto rounded-full flex items-center justify-center shadow-lg"
                        style={{ background: item.gradient }}
                      >
                        <item.icon className="w-10 h-10 text-white" />
                      </div>
                    </div>

                    <h3 
                      className="text-3xl font-bold mb-6 relative z-10"
                      style={{ 
                        fontFamily: 'Playfair Display, serif',
                        color: '#ffffff'
                      }}
                    >
                      {item.title}
                    </h3>
                    <p 
                      className="text-2xl mb-4 relative z-10"
                      style={{ 
                        fontFamily: 'Inter, sans-serif',
                        color: '#e2e8f0',
                        fontWeight: '600'
                      }}
                    >
                      {item.main}
                    </p>
                    <p 
                      className="text-lg relative z-10"
                      style={{ 
                        fontFamily: 'Inter, sans-serif',
                        color: '#94a3b8'
                      }}
                    >
                      {item.sub}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ENHANCED LOCATION SECTION */}
        <section className="py-32 relative" style={{ background: 'linear-gradient(135deg, #16213e 0%, #1a1a2e 50%, #0f0f23 100%)' }}>
          <div className="max-w-7xl mx-auto px-8">
            <div className="text-center mb-20">
              <h2 
                className="text-7xl font-bold mb-6"
                style={{ 
                  fontFamily: 'Playfair Display, serif',
                  background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                Local da Festa
              </h2>
              <div 
                className="w-24 h-1 mx-auto mt-6 rounded-full"
                style={{ background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)' }}
              />
            </div>

            <div 
              className="relative p-16 rounded-3xl border-2 shadow-2xl backdrop-blur-md overflow-hidden"
              style={{ 
                background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
                borderColor: '#3b82f6',
                boxShadow: '0 0 80px rgba(59, 130, 246, 0.2)'
              }}
            >
              {/* Decorative elements */}
              <div className="absolute top-0 left-0 w-40 h-40 opacity-10">
                <div className="w-full h-full rounded-full" style={{
                  background: 'radial-gradient(circle, #3b82f6 30%, transparent 70%)'
                }} />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
                {/* Enhanced left side */}
                <div>
                  <div className="flex items-start gap-6 mb-10">
                    <div className="p-4 rounded-full shadow-lg" 
                         style={{ background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)' }}>
                      <MapPin className="w-10 h-10 text-white" />
                    </div>
                    <div>
                      <h3 
                        className="text-5xl font-bold mb-4"
                        style={{ 
                          fontFamily: 'Playfair Display, serif',
                          color: '#ffffff'
                        }}
                      >
                        Casa da Nely
                      </h3>
                      <p 
                        className="text-2xl"
                        style={{ 
                          fontFamily: 'Inter, sans-serif',
                          color: '#cbd5e1'
                        }}
                      >
                        Olho d'Água - Moju, PA
                      </p>
                    </div>
                  </div>
                  
                  <p 
                    className="text-xl leading-relaxed mb-12"
                    style={{ 
                      fontFamily: 'Inter, sans-serif',
                      color: '#e2e8f0'
                    }}
                  >
                    Um local especial escolhido com carinho para celebrar esta data única. 
                    Ambiente acolhedor e familiar, perfeito para reunir todos os que amam a Ieda Maria.
                  </p>

                  <Button 
                    onClick={handleMaps}
                    className="px-12 py-6 text-xl font-semibold rounded-2xl shadow-lg hover:scale-105 transition-all duration-300 relative overflow-hidden group"
                    style={{ 
                      background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                      fontFamily: 'Inter, sans-serif',
                      border: 'none'
                    }}
                  >
                    <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                    <Navigation className="w-6 h-6 mr-4 relative z-10" />
                    <span className="relative z-10">Ver no Google Maps</span>
                  </Button>
                </div>

                {/* Enhanced right side */}
                <div 
                  className="p-10 rounded-2xl border backdrop-blur-md"
                  style={{ 
                    background: 'rgba(0, 0, 0, 0.3)',
                    borderColor: '#3b82f6'
                  }}
                >
                  <h4 
                    className="text-3xl font-bold mb-8"
                    style={{ 
                      fontFamily: 'Playfair Display, serif',
                      color: '#3b82f6'
                    }}
                  >
                    Informações Importantes
                  </h4>
                  
                  <div className="space-y-6">
                    {[
                      { color: '#fbbf24', label: 'Referência', value: 'P6W4+FQ7' },
                      { color: '#ec4899', label: 'Coordenadas', value: '2°15\'13.8"S 48°47\'35.1"W' },
                      { color: '#8b5cf6', label: 'Estacionamento', value: 'Disponível no local' }
                    ].map((info, index) => (
                      <div key={index} className="flex items-start gap-4 p-4 rounded-xl backdrop-blur-sm" 
                           style={{ background: 'rgba(255, 255, 255, 0.05)' }}>
                        <div 
                          className="w-4 h-4 rounded-full mt-2 shadow-lg"
                          style={{ backgroundColor: info.color, boxShadow: `0 0 10px ${info.color}` }}
                        />
                        <p style={{ color: '#e2e8f0', fontFamily: 'Inter, sans-serif', fontSize: '18px' }}>
                          <span style={{ color: info.color, fontWeight: '600' }}>{info.label}:</span> {info.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ENHANCED SPECIAL MESSAGE SECTION */}
        <section 
          className="py-32 relative overflow-hidden"
          style={{ 
            background: `
              radial-gradient(circle at 30% 70%, rgba(251, 191, 36, 0.15) 0%, transparent 50%),
              radial-gradient(circle at 70% 30%, rgba(236, 72, 153, 0.15) 0%, transparent 50%),
              linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)
            `
          }}
        >
          {/* Floating quote marks */}
          <div className="absolute top-20 left-20 text-8xl opacity-10" style={{ color: '#fbbf24', fontFamily: 'serif' }}>"</div>
          <div className="absolute bottom-20 right-20 text-8xl opacity-10 rotate-180" style={{ color: '#fbbf24', fontFamily: 'serif' }}>"</div>

          <div className="max-w-6xl mx-auto px-8 text-center relative z-10">
            <h2 
              className="text-7xl font-bold mb-16"
              style={{ 
                fontFamily: 'Playfair Display, serif',
                background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              Uma Celebração Especial
            </h2>

            <div 
              className="relative p-16 rounded-3xl border-2 shadow-2xl backdrop-blur-md overflow-hidden"
              style={{ 
                background: 'linear-gradient(135deg, rgba(251, 191, 36, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)',
                borderColor: '#fbbf24',
                boxShadow: '0 0 100px rgba(251, 191, 36, 0.2)'
              }}
            >
              {/* Decorative corner */}
              <div className="absolute -top-10 -right-10 w-40 h-40 opacity-10">
                <div className="w-full h-full rounded-full" style={{
                  background: 'conic-gradient(from 0deg, #fbbf24, #ec4899, #8b5cf6, #fbbf24)',
                  animation: 'rotate 15s linear infinite'
                }} />
              </div>

              <blockquote 
                className="text-4xl italic leading-relaxed mb-12 relative z-10"
                style={{ 
                  fontFamily: 'Playfair Display, serif',
                  color: '#ffffff'
                }}
              >
                "Alguns momentos são tão especiais que não podem passar em silêncio."
              </blockquote>
              
              <p 
                className="text-2xl leading-relaxed relative z-10"
                style={{ 
                  fontFamily: 'Inter, sans-serif',
                  color: '#cbd5e1'
                }}
              >
                Esta celebração é mais do que uma festa de aniversário. É um momento de gratidão por ter Ieda Maria em nossas vidas, uma oportunidade de demonstrar o quanto ela significa para cada um de nós, e uma ocasião para criar novas memórias que levaremos no coração para sempre.
              </p>
            </div>
          </div>
        </section>

        {/* ENHANCED RSVP SECTION */}
        <section className="py-32 relative" style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #0f0f23 100%)' }}>
          <div className="max-w-6xl mx-auto px-8 text-center">
            <h2 
              className="text-7xl font-bold mb-12"
              style={{ 
                fontFamily: 'Playfair Display, serif',
                background: 'linear-gradient(135deg, #ec4899 0%, #be185d 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              Confirme sua Presença
            </h2>

            <p 
              className="text-2xl mb-16 leading-relaxed max-w-4xl mx-auto"
              style={{ 
                fontFamily: 'Inter, sans-serif',
                color: '#cbd5e1'
              }}
            >
              Para que possamos preparar tudo com carinho, confirme sua presença até o dia 24 de agosto.
            </p>

            <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
              <Button 
                onClick={handleWhatsApp}
                className="group relative px-16 py-8 text-2xl font-semibold rounded-2xl shadow-lg hover:scale-105 transition-all duration-300 overflow-hidden"
                style={{ 
                  background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
                  fontFamily: 'Inter, sans-serif',
                  border: 'none'
                }}
              >
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                <MessageCircle className="w-8 h-8 mr-4 relative z-10" />
                <span className="relative z-10">Confirmar no WhatsApp</span>
              </Button>

              <Button 
                onClick={handleMaps}
                className="group relative px-16 py-8 text-2xl font-semibold rounded-2xl shadow-lg hover:scale-105 transition-all duration-300 overflow-hidden"
                style={{ 
                  background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                  fontFamily: 'Inter, sans-serif',
                  border: 'none'
                }}
              >
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                <Navigation className="w-8 h-8 mr-4 relative z-10" />
                <span className="relative z-10">Ver Localização</span>
              </Button>
            </div>
          </div>
        </section>

        {/* ENHANCED FOOTER */}
        <footer className="py-24 text-center relative overflow-hidden" style={{ backgroundColor: '#050505' }}>
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-5">
            <div style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(251,191,36,0.5) 1px, transparent 0)`,
              backgroundSize: '20px 20px'
            }} className="w-full h-full" />
          </div>

          <div className="relative z-10">
            <p 
              className="text-6xl mb-6"
              style={{ 
                fontFamily: 'Great Vibes, cursive',
                background: 'linear-gradient(135deg, #fbbf24 0%, #ec4899 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              Esperamos por você
            </p>
            <p 
              className="text-xl mb-8"
              style={{ 
                fontFamily: 'Inter, sans-serif',
                color: '#64748b'
              }}
            >
              Com amor, família e amigos da Ieda
            </p>

            {/* Enhanced decorative elements */}
            <div className="flex justify-center items-center gap-6">
              <div 
                className="w-20 h-0.5 rounded-full"
                style={{ background: 'linear-gradient(90deg, transparent, #fbbf24)' }}
              />
              <Heart className="w-8 h-8 animate-pulse" style={{ color: '#ec4899' }} />
              <div 
                className="w-20 h-0.5 rounded-full"
                style={{ background: 'linear-gradient(90deg, #fbbf24, transparent)' }}
              />
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}