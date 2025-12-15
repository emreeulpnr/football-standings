import { useState, useEffect } from 'react'
import Layout from './components/Layout'
import LeagueSelector from './components/LeagueSelector'
import LeagueTable from './components/LeagueTable'
import MatchesList from './components/MatchesList'
import VotingPage from './components/VotingPage'
import LoginPage from './components/LoginPage'
import RegisterPage from './components/RegisterPage'
import { leagues } from './data/leagues'
import { useStandings } from './hooks/useStandings'
import { AuthProvider, useAuth } from './context/AuthContext'

// Inner App Component to use AuthContext
const FootballApp = () => {
  const [currentLeagueId, setCurrentLeagueId] = useState('pl')
  const { data: currentData, loading, error } = useStandings(currentLeagueId)
  const currentLeague = leagues.find(l => l.id === currentLeagueId)

  // 'standings', 'fixtures', 'stars', 'login', 'register'
  const [activeTab, setActiveTab] = useState('standings')

  const { user, logout } = useAuth()

  useEffect(() => {
    if (activeTab === 'stars') {
      document.title = 'Haftanın Yıldızları - Oylama';
    } else if (activeTab === 'login') {
      document.title = 'Giriş Yap - Football Arena';
    } else if (activeTab === 'register') {
      document.title = 'Kayıt Ol - Football Arena';
    } else if (currentLeague) {
      document.title = `${currentLeague.name} Puan Durumu - Football Standings`
    }
  }, [currentLeague, activeTab])

  const renderHeaderActions = () => {
    if (user) {
      return (
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium text-sky-400 hidden sm:block">
            @{user.username}
          </span>
          <button
            onClick={() => {
              logout();
              setActiveTab('standings');
            }}
            className="text-xs sm:text-sm bg-white/10 hover:bg-red-500/20 text-white hover:text-red-400 px-4 py-2 rounded-lg border border-white/10 transition-all backdrop-blur-sm"
          >
            Çıkış Yap
          </button>
        </div>
      );
    }

    return (
      <>
        <button
          onClick={() => setActiveTab('login')}
          className="text-xs sm:text-sm bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg border border-white/10 transition-all backdrop-blur-sm"
        >
          Giriş Yap
        </button>
        <button
          onClick={() => setActiveTab('register')}
          className="text-xs sm:text-sm bg-football-accent hover:bg-football-accent/80 text-football-dark font-bold px-4 py-2 rounded-lg transition-all shadow-lg shadow-football-accent/20"
        >
          Kayıt Ol
        </button>
      </>
    );
  };

  // If implementing pages (login/register), we might hide the main selector/tabs
  // or keep them accessible. For now, let's treat login/register as full-page overlays or separate views
  const isAuthPage = activeTab === 'login' || activeTab === 'register';

  return (
    <Layout headerActions={renderHeaderActions()}>
      {isAuthPage ? (
        <>
          {activeTab === 'login' && <LoginPage onNavigate={setActiveTab} />}
          {activeTab === 'register' && <RegisterPage onNavigate={setActiveTab} />}
        </>
      ) : (
        <div className="flex flex-col gap-8 animate-[fadeIn_0.3s_ease-out]">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-light text-white/80">Ligi Seçin</h2>
          </div>

          <LeagueSelector
            leagues={leagues}
            currentLeague={currentLeagueId}
            onLeagueChange={setCurrentLeagueId}
          />

          {/* Tabs */}
          <div className="flex justify-center flex-wrap gap-2 sm:gap-4 border-b border-white/10 pb-4">
            <button
              onClick={() => setActiveTab('standings')}
              className={`px-4 sm:px-6 py-2 rounded-lg font-medium transition-all ${activeTab === 'standings' ? 'bg-white text-black shadow-lg shadow-white/10' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
            >
              Puan Durumu
            </button>
            <button
              onClick={() => setActiveTab('fixtures')}
              className={`px-4 sm:px-6 py-2 rounded-lg font-medium transition-all ${activeTab === 'fixtures' ? 'bg-white text-black shadow-lg shadow-white/10' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
            >
              Fikstür
            </button>
            <button
              onClick={() => setActiveTab('stars')}
              className={`px-4 sm:px-6 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${activeTab === 'stars' ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-lg shadow-sky-500/30' : 'text-gray-400 hover:text-sky-400 hover:bg-white/5'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              Yıldızlar
            </button>
          </div>

          <div className="min-h-[400px]">
            {activeTab === 'standings' && (
              <>
                {loading && (
                  <div className="text-center py-12 text-white/60 animate-pulse">
                    Veriler yükleniyor...
                  </div>
                )}

                {error && (
                  <div className="text-center py-12 text-red-400">
                    Veriler yüklenirken bir hata oluştu. Lütfen API anahtarınızı kontrol edin.
                  </div>
                )}

                {!loading && !error && currentData && (
                  <LeagueTable
                    data={currentData}
                    leagueName={currentLeague?.name}
                  />
                )}
              </>
            )}

            {activeTab === 'fixtures' && (
              <MatchesList leagueId={currentLeagueId} />
            )}

            {activeTab === 'stars' && (
              <VotingPage leagueId={currentLeagueId} />
            )}
          </div>
        </div>
      )}
    </Layout>
  )
}

function App() {
  return (
    <AuthProvider>
      <FootballApp />
    </AuthProvider>
  )
}

export default App
