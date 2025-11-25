import React, { useState } from 'react';
import { Calendar, Plus, User, Pill, Bell, Clock, Trash2, Edit2, LogOut } from 'lucide-react';

export default function MedicationApp() {
  const [currentView, setCurrentView] = useState('login');
  const [isRegistering, setIsRegistering] = useState(false);
  const [userData, setUserData] = useState({ name: '', email: '', password: '' });
  const [pathologies, setPathologies] = useState([]);
  const [medications, setMedications] = useState([]);
  const [editingProfile, setEditingProfile] = useState(false);

  // Login/Register View
  const LoginView = () => (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-12 w-full max-w-2xl">
        <div className="text-center mb-12">
          <div className="bg-blue-500 w-32 h-32 rounded-full mx-auto mb-6 flex items-center justify-center">
            <Pill size={64} className="text-white" />
          </div>
          <h1 className="text-5xl font-bold text-gray-800 mb-4">Mi Medicación</h1>
          <p className="text-2xl text-gray-600">Tu asistente de salud personal</p>
        </div>

        <div className="space-y-6">
          {isRegistering && (
            <input
              type="text"
              placeholder="Nombre completo"
              className="w-full p-6 text-2xl border-4 border-gray-300 rounded-2xl focus:border-blue-500 focus:outline-none"
              value={userData.name}
              onChange={(e) => setUserData({...userData, name: e.target.value})}
            />
          )}
          
          <input
            type="email"
            placeholder="Correo electrónico"
            className="w-full p-6 text-2xl border-4 border-gray-300 rounded-2xl focus:border-blue-500 focus:outline-none"
            value={userData.email}
            onChange={(e) => setUserData({...userData, email: e.target.value})}
          />
          
          <input
            type="password"
            placeholder="Contraseña"
            className="w-full p-6 text-2xl border-4 border-gray-300 rounded-2xl focus:border-blue-500 focus:outline-none"
            value={userData.password}
            onChange={(e) => setUserData({...userData, password: e.target.value})}
          />

          <button
            onClick={() => setCurrentView('home')}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white text-3xl font-bold py-6 rounded-2xl transition-colors"
          >
            {isRegistering ? 'Registrarse' : 'Iniciar Sesión'}
          </button>

          <button
            onClick={() => setIsRegistering(!isRegistering)}
            className="w-full text-2xl text-blue-500 hover:text-blue-600 py-4"
          >
            {isRegistering ? '¿Ya tienes cuenta? Inicia sesión' : '¿No tienes cuenta? Regístrate'}
          </button>
        </div>
      </div>
    </div>
  );

  // Home View
  const HomeView = () => (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-blue-500 text-white p-6 shadow-lg">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <div className="flex items-center space-x-4">
            <Pill size={48} />
            <h1 className="text-4xl font-bold">Mi Medicación</h1>
          </div>
          <button
            onClick={() => setCurrentView('profile')}
            className="bg-blue-600 hover:bg-blue-700 p-4 rounded-2xl transition-colors"
          >
            <User size={36} />
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <button
            onClick={() => setCurrentView('pathologies')}
            className="bg-white hover:bg-blue-50 rounded-3xl shadow-xl p-12 transition-all transform hover:scale-105"
          >
            <div className="flex flex-col items-center space-y-6">
              <div className="bg-green-500 p-8 rounded-full">
                <Plus size={64} className="text-white" />
              </div>
              <h2 className="text-4xl font-bold text-gray-800">Mis Patologías</h2>
              <p className="text-2xl text-gray-600 text-center">Registra tus condiciones de salud</p>
              <div className="bg-green-100 px-8 py-3 rounded-full">
                <span className="text-3xl font-bold text-green-700">{pathologies.length}</span>
              </div>
            </div>
          </button>

          <button
            onClick={() => setCurrentView('medications')}
            className="bg-white hover:bg-blue-50 rounded-3xl shadow-xl p-12 transition-all transform hover:scale-105"
          >
            <div className="flex flex-col items-center space-y-6">
              <div className="bg-orange-500 p-8 rounded-full">
                <Bell size={64} className="text-white" />
              </div>
              <h2 className="text-4xl font-bold text-gray-800">Mis Medicamentos</h2>
              <p className="text-2xl text-gray-600 text-center">Programa tus recordatorios</p>
              <div className="bg-orange-100 px-8 py-3 rounded-full">
                <span className="text-3xl font-bold text-orange-700">{medications.length}</span>
              </div>
            </div>
          </button>

          <button
            onClick={() => setCurrentView('calendar')}
            className="bg-white hover:bg-blue-50 rounded-3xl shadow-xl p-12 transition-all transform hover:scale-105"
          >
            <div className="flex flex-col items-center space-y-6">
              <div className="bg-purple-500 p-8 rounded-full">
                <Calendar size={64} className="text-white" />
              </div>
              <h2 className="text-4xl font-bold text-gray-800">Mi Calendario</h2>
              <p className="text-2xl text-gray-600 text-center">Ve tus medicamentos del día</p>
            </div>
          </button>

          <button
            onClick={() => setCurrentView('profile')}
            className="bg-white hover:bg-blue-50 rounded-3xl shadow-xl p-12 transition-all transform hover:scale-105"
          >
            <div className="flex flex-col items-center space-y-6">
              <div className="bg-blue-500 p-8 rounded-full">
                <User size={64} className="text-white" />
              </div>
              <h2 className="text-4xl font-bold text-gray-800">Mi Perfil</h2>
              <p className="text-2xl text-gray-600 text-center">Ajusta tu información personal</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );

  // Pathologies View
  const PathologiesView = () => {
    const [newPathology, setNewPathology] = useState('');

    const addPathology = () => {
      if (newPathology.trim()) {
        setPathologies([...pathologies, { id: Date.now(), name: newPathology }]);
        setNewPathology('');
      }
    };

    return (
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-green-500 text-white p-6 shadow-lg">
          <div className="flex items-center justify-between max-w-7xl mx-auto">
            <button
              onClick={() => setCurrentView('home')}
              className="text-3xl hover:underline"
            >
              ← Volver
            </button>
            <h1 className="text-4xl font-bold">Mis Patologías</h1>
            <div className="w-32"></div>
          </div>
        </nav>

        <div className="max-w-5xl mx-auto p-8">
          <div className="bg-white rounded-3xl shadow-xl p-12 mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Agregar Nueva Patología</h2>
            <div className="flex gap-4">
              <input
                type="text"
                placeholder="Ej: Diabetes, Hipertensión..."
                className="flex-1 p-6 text-2xl border-4 border-gray-300 rounded-2xl focus:border-green-500 focus:outline-none"
                value={newPathology}
                onChange={(e) => setNewPathology(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addPathology()}
              />
              <button
                onClick={addPathology}
                className="bg-green-500 hover:bg-green-600 text-white px-12 py-6 rounded-2xl text-2xl font-bold transition-colors"
              >
                Agregar
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {pathologies.length === 0 ? (
              <div className="bg-white rounded-3xl shadow-xl p-12 text-center">
                <p className="text-3xl text-gray-500">No tienes patologías registradas</p>
              </div>
            ) : (
              pathologies.map((pathology) => (
                <div key={pathology.id} className="bg-white rounded-3xl shadow-lg p-8 flex items-center justify-between">
                  <span className="text-3xl text-gray-800">{pathology.name}</span>
                  <button
                    onClick={() => setPathologies(pathologies.filter(p => p.id !== pathology.id))}
                    className="bg-red-500 hover:bg-red-600 text-white p-4 rounded-xl transition-colors"
                  >
                    <Trash2 size={32} />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    );
  };

  // Medications View
  const MedicationsView = () => {
    const [showForm, setShowForm] = useState(false);
    const [newMed, setNewMed] = useState({
      name: '',
      pathology: '',
      time: '',
      frequency: 'daily'
    });

    const addMedication = () => {
      if (newMed.name && newMed.time) {
        setMedications([...medications, { ...newMed, id: Date.now() }]);
        setNewMed({ name: '', pathology: '', time: '', frequency: 'daily' });
        setShowForm(false);
      }
    };

    return (
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-orange-500 text-white p-6 shadow-lg">
          <div className="flex items-center justify-between max-w-7xl mx-auto">
            <button
              onClick={() => setCurrentView('home')}
              className="text-3xl hover:underline"
            >
              ← Volver
            </button>
            <h1 className="text-4xl font-bold">Mis Medicamentos</h1>
            <div className="w-32"></div>
          </div>
        </nav>

        <div className="max-w-5xl mx-auto p-8">
          {!showForm ? (
            <button
              onClick={() => setShowForm(true)}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white text-3xl font-bold py-8 rounded-3xl mb-8 transition-colors"
            >
              + Agregar Medicamento
            </button>
          ) : (
            <div className="bg-white rounded-3xl shadow-xl p-12 mb-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-8">Nuevo Medicamento</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-2xl font-semibold text-gray-700 mb-3">Nombre del medicamento</label>
                  <input
                    type="text"
                    placeholder="Ej: Aspirina"
                    className="w-full p-6 text-2xl border-4 border-gray-300 rounded-2xl focus:border-orange-500 focus:outline-none"
                    value={newMed.name}
                    onChange={(e) => setNewMed({...newMed, name: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-2xl font-semibold text-gray-700 mb-3">Patología relacionada</label>
                  <select
                    className="w-full p-6 text-2xl border-4 border-gray-300 rounded-2xl focus:border-orange-500 focus:outline-none"
                    value={newMed.pathology}
                    onChange={(e) => setNewMed({...newMed, pathology: e.target.value})}
                  >
                    <option value="">Seleccionar...</option>
                    {pathologies.map(p => (
                      <option key={p.id} value={p.name}>{p.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-2xl font-semibold text-gray-700 mb-3">Hora de toma</label>
                  <input
                    type="time"
                    className="w-full p-6 text-2xl border-4 border-gray-300 rounded-2xl focus:border-orange-500 focus:outline-none"
                    value={newMed.time}
                    onChange={(e) => setNewMed({...newMed, time: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-2xl font-semibold text-gray-700 mb-3">Frecuencia</label>
                  <select
                    className="w-full p-6 text-2xl border-4 border-gray-300 rounded-2xl focus:border-orange-500 focus:outline-none"
                    value={newMed.frequency}
                    onChange={(e) => setNewMed({...newMed, frequency: e.target.value})}
                  >
                    <option value="daily">Diario</option>
                    <option value="weekly">Semanal</option>
                    <option value="monthly">Mensual</option>
                  </select>
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    onClick={addMedication}
                    className="flex-1 bg-orange-500 hover:bg-orange-600 text-white text-2xl font-bold py-6 rounded-2xl transition-colors"
                  >
                    Guardar
                  </button>
                  <button
                    onClick={() => setShowForm(false)}
                    className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 text-2xl font-bold py-6 rounded-2xl transition-colors"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="space-y-4">
            {medications.length === 0 ? (
              <div className="bg-white rounded-3xl shadow-xl p-12 text-center">
                <p className="text-3xl text-gray-500">No tienes medicamentos registrados</p>
              </div>
            ) : (
              medications.map((med) => (
                <div key={med.id} className="bg-white rounded-3xl shadow-lg p-8">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="text-3xl font-bold text-gray-800 mb-2">{med.name}</h3>
                      <p className="text-2xl text-gray-600 mb-2">
                        <span className="font-semibold">Patología:</span> {med.pathology || 'No especificada'}
                      </p>
                      <div className="flex items-center gap-4 text-2xl text-gray-600">
                        <span className="flex items-center gap-2">
                          <Clock size={24} />
                          {med.time}
                        </span>
                        <span className="bg-blue-100 px-4 py-2 rounded-full text-blue-700">
                          {med.frequency === 'daily' ? 'Diario' : med.frequency === 'weekly' ? 'Semanal' : 'Mensual'}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => setMedications(medications.filter(m => m.id !== med.id))}
                      className="bg-red-500 hover:bg-red-600 text-white p-4 rounded-xl transition-colors ml-4"
                    >
                      <Trash2 size={32} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    );
  };

  // Calendar View
  const CalendarView = () => {
    const today = new Date().toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    return (
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-purple-500 text-white p-6 shadow-lg">
          <div className="flex items-center justify-between max-w-7xl mx-auto">
            <button
              onClick={() => setCurrentView('home')}
              className="text-3xl hover:underline"
            >
              ← Volver
            </button>
            <h1 className="text-4xl font-bold">Mi Calendario</h1>
            <div className="w-32"></div>
          </div>
        </nav>

        <div className="max-w-5xl mx-auto p-8">
          <div className="bg-white rounded-3xl shadow-xl p-12 mb-8">
            <div className="text-center mb-8">
              <Calendar size={80} className="mx-auto mb-4 text-purple-500" />
              <h2 className="text-4xl font-bold text-gray-800 capitalize">{today}</h2>
            </div>

            <div className="space-y-4">
              {medications.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-3xl text-gray-500">No tienes medicamentos programados</p>
                </div>
              ) : (
                medications
                  .sort((a, b) => a.time.localeCompare(b.time))
                  .map((med) => (
                    <div key={med.id} className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-8 border-l-8 border-purple-500">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="text-3xl font-bold text-gray-800 mb-2">{med.name}</h3>
                          <p className="text-2xl text-gray-600">{med.pathology}</p>
                        </div>
                        <div className="text-right">
                          <div className="bg-purple-500 text-white px-8 py-4 rounded-2xl">
                            <Clock size={32} className="inline mr-2" />
                            <span className="text-3xl font-bold">{med.time}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Profile View
  const ProfileView = () => {
    return (
      <div className="min-h-screen bg-gray-50">
        <nav className="bg-blue-500 text-white p-6 shadow-lg">
          <div className="flex items-center justify-between max-w-7xl mx-auto">
            <button
              onClick={() => setCurrentView('home')}
              className="text-3xl hover:underline"
            >
              ← Volver
            </button>
            <h1 className="text-4xl font-bold">Mi Perfil</h1>
            <div className="w-32"></div>
          </div>
        </nav>

        <div className="max-w-5xl mx-auto p-8">
          <div className="bg-white rounded-3xl shadow-xl p-12 mb-8">
            <div className="text-center mb-12">
              <div className="bg-blue-500 w-40 h-40 rounded-full mx-auto mb-6 flex items-center justify-center">
                <User size={80} className="text-white" />
              </div>
              <h2 className="text-4xl font-bold text-gray-800">{userData.name || 'Usuario'}</h2>
              <p className="text-2xl text-gray-600 mt-2">{userData.email}</p>
            </div>

            {!editingProfile ? (
              <button
                onClick={() => setEditingProfile(true)}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white text-3xl font-bold py-6 rounded-2xl mb-4 transition-colors"
              >
                Editar Perfil
              </button>
            ) : (
              <div className="space-y-6 mb-4">
                <div>
                  <label className="block text-2xl font-semibold text-gray-700 mb-3">Nombre</label>
                  <input
                    type="text"
                    className="w-full p-6 text-2xl border-4 border-gray-300 rounded-2xl focus:border-blue-500 focus:outline-none"
                    value={userData.name}
                    onChange={(e) => setUserData({...userData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-2xl font-semibold text-gray-700 mb-3">Correo</label>
                  <input
                    type="email"
                    className="w-full p-6 text-2xl border-4 border-gray-300 rounded-2xl focus:border-blue-500 focus:outline-none"
                    value={userData.email}
                    onChange={(e) => setUserData({...userData, email: e.target.value})}
                  />
                </div>
                <button
                  onClick={() => setEditingProfile(false)}
                  className="w-full bg-green-500 hover:bg-green-600 text-white text-3xl font-bold py-6 rounded-2xl transition-colors"
                >
                  Guardar Cambios
                </button>
              </div>
            )}
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-12 mb-8">
            <h3 className="text-3xl font-bold text-gray-800 mb-6">Mis Patologías Registradas</h3>
            <div className="space-y-3">
              {pathologies.length === 0 ? (
                <p className="text-2xl text-gray-500">No hay patologías registradas</p>
              ) : (
                pathologies.map((p) => (
                  <div key={p.id} className="bg-green-50 p-6 rounded-2xl border-l-4 border-green-500">
                    <span className="text-2xl text-gray-800">{p.name}</span>
                  </div>
                ))
              )}
            </div>
          </div>

          <button
            onClick={() => {
              setCurrentView('login');
              setUserData({ name: '', email: '', password: '' });
              setPathologies([]);
              setMedications([]);
            }}
            className="w-full bg-red-500 hover:bg-red-600 text-white text-3xl font-bold py-6 rounded-2xl transition-colors flex items-center justify-center gap-4"
          >
            <LogOut size={36} />
            Cerrar Sesión
          </button>
        </div>
      </div>
    );
  };

  // Render current view
  return (
    <div className="font-sans">
      {currentView === 'login' && <LoginView />}
      {currentView === 'home' && <HomeView />}
      {currentView === 'pathologies' && <PathologiesView />}
      {currentView === 'medications' && <MedicationsView />}
      {currentView === 'calendar' && <CalendarView />}
      {currentView === 'profile' && <ProfileView />}
    </div>
  );
}