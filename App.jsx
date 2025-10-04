import { useState } from 'react'
import { Search, CheckCircle, XCircle, User, CreditCard, Hash } from 'lucide-react'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import logo from './assets/logo-quadrada.png'
import './App.css'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [searchType, setSearchType] = useState('nome')
  const [searchResult, setSearchResult] = useState(null)
  const [isSearching, setIsSearching] = useState(false)
  const [notification, setNotification] = useState(null)

  // Simulação de banco de dados de passageiros
  const mockDatabase = [
    { id: '001', nome: 'João Silva', cpf: '123.456.789-00', idGratuito: 'GT-2024-001', status: 'ativo' },
    { id: '002', nome: 'Maria Santos', cpf: '987.654.321-00', idGratuito: 'GT-2024-002', status: 'ativo' },
    { id: '003', nome: 'Pedro Oliveira', cpf: '456.789.123-00', idGratuito: 'GT-2024-003', status: 'ativo' },
    { id: '004', nome: 'Ana Costa', cpf: '321.654.987-00', idGratuito: 'GT-2024-004', status: 'ativo' },
    { id: '005', nome: 'Carlos Souza', cpf: '789.123.456-00', idGratuito: 'GT-2024-005', status: 'ativo' },
  ]

  const handleSearch = () => {
    if (!searchTerm.trim()) {
      showNotification('Digite algo para pesquisar', 'error')
      return
    }

    setIsSearching(true)
    
    // Simular delay de busca
    setTimeout(() => {
      let result = null
      
      switch(searchType) {
        case 'nome':
          result = mockDatabase.find(p => 
            p.nome.toLowerCase().includes(searchTerm.toLowerCase())
          )
          break
        case 'cpf':
          result = mockDatabase.find(p => 
            p.cpf.replace(/\D/g, '').includes(searchTerm.replace(/\D/g, ''))
          )
          break
        case 'id':
          result = mockDatabase.find(p => 
            p.id === searchTerm || p.idGratuito.toLowerCase().includes(searchTerm.toLowerCase())
          )
          break
        default:
          result = null
      }

      setSearchResult(result)
      setIsSearching(false)
      
      if (!result) {
        showNotification('Passageiro não encontrado', 'error')
      }
    }, 500)
  }

  const handleLiberate = () => {
    if (!searchResult) return

    // Simular envio para banco de dados
    const entry = {
      passageiroId: searchResult.id,
      nome: searchResult.nome,
      cpf: searchResult.cpf,
      timestamp: new Date().toISOString(),
      tipo: 'liberacao_manual'
    }

    console.log('Entrada registrada:', entry)
    
    showNotification(`Acesso liberado para ${searchResult.nome}`, 'success')
    
    // Limpar após 2 segundos
    setTimeout(() => {
      setSearchResult(null)
      setSearchTerm('')
    }, 2000)
  }

  const showNotification = (message, type) => {
    setNotification({ message, type })
    setTimeout(() => setNotification(null), 3000)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      {/* Notification */}
      {notification && (
        <div className={`fixed top-4 right-4 z-50 animate-in slide-in-from-top duration-300 ${
          notification.type === 'success' ? 'bg-green-500' : 'bg-red-500'
        } text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2`}>
          {notification.type === 'success' ? <CheckCircle size={20} /> : <XCircle size={20} />}
          {notification.message}
        </div>
      )}

      <Card className="w-full max-w-2xl shadow-2xl">
        <CardHeader className="text-center space-y-4 pb-8">
          <div className="flex justify-center">
            <img src={logo} alt="Arpa Logo" className="w-32 h-32 object-contain" />
          </div>
          <CardTitle className="text-3xl font-bold text-gray-800">
            Controle de Acesso Arpa
          </CardTitle>
          <p className="text-gray-600">
            Sistema de liberação manual para transporte público
          </p>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Search Type Selector */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">
              Tipo de Pesquisa
            </label>
            <Select value={searchType} onValueChange={setSearchType}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="nome">
                  <div className="flex items-center gap-2">
                    <User size={16} />
                    Nome do Passageiro
                  </div>
                </SelectItem>
                <SelectItem value="cpf">
                  <div className="flex items-center gap-2">
                    <CreditCard size={16} />
                    CPF
                  </div>
                </SelectItem>
                <SelectItem value="id">
                  <div className="flex items-center gap-2">
                    <Hash size={16} />
                    ID de Usuário Gratuito
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Search Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">
              {searchType === 'nome' && 'Digite o nome do passageiro'}
              {searchType === 'cpf' && 'Digite o CPF'}
              {searchType === 'id' && 'Digite o ID do usuário'}
            </label>
            <div className="flex gap-2">
              <Input
                type="text"
                placeholder={
                  searchType === 'nome' ? 'Ex: João Silva' :
                  searchType === 'cpf' ? 'Ex: 123.456.789-00' :
                  'Ex: GT-2024-001'
                }
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1 text-lg"
                disabled={isSearching}
              />
              <Button 
                onClick={handleSearch}
                disabled={isSearching}
                className="px-6"
              >
                <Search className="mr-2" size={20} />
                Buscar
              </Button>
            </div>
          </div>

          {/* Search Result */}
          {searchResult && (
            <div className="animate-in fade-in duration-300">
              <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-200">
                <CardContent className="pt-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-gray-800">
                        Passageiro Encontrado
                      </h3>
                      <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                        Ativo
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600 font-medium">Nome:</p>
                        <p className="text-gray-900 font-semibold">{searchResult.nome}</p>
                      </div>
                      <div>
                        <p className="text-gray-600 font-medium">CPF:</p>
                        <p className="text-gray-900 font-semibold">{searchResult.cpf}</p>
                      </div>
                      <div>
                        <p className="text-gray-600 font-medium">ID:</p>
                        <p className="text-gray-900 font-semibold">{searchResult.id}</p>
                      </div>
                      <div>
                        <p className="text-gray-600 font-medium">ID Gratuito:</p>
                        <p className="text-gray-900 font-semibold">{searchResult.idGratuito}</p>
                      </div>
                    </div>

                    <Button 
                      onClick={handleLiberate}
                      className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-6 text-lg mt-4"
                    >
                      <CheckCircle className="mr-2" size={24} />
                      Liberar Acesso na Catraca
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Instructions */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-gray-700">
            <p className="font-semibold mb-2">Instruções:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Selecione o tipo de pesquisa (Nome, CPF ou ID)</li>
              <li>Digite a informação do passageiro</li>
              <li>Clique em "Buscar" ou pressione Enter</li>
              <li>Confirme os dados e clique em "Liberar Acesso"</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default App
