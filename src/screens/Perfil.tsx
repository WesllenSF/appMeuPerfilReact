import { Image, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../App';

type PerfilRoute = RouteProp<RootStackParamList, 'Perfil'>;
type PerfilNavigation = NativeStackNavigationProp<RootStackParamList, 'Perfil'>;

export default function Perfil() {
  // Acessa navegação para voltar
  const navigation = useNavigation<PerfilNavigation>();
  // Recebe os parâmetros enviados pela tela de Cadastro
  const route = useRoute<PerfilRoute>();
  const { nome, email, foto } = route.params;

  // Layout com estilização moderna
  return (
    <SafeAreaView style={estilos.tela}>
      <View style={estilos.cartao}>
        <Text style={estilos.titulo}>Perfil do Usuário</Text>
        {/* Exibe a foto se houver */}
        {foto ? (
          <Image source={{ uri: foto }} style={estilos.imagemFoto} />
        ) : (
          <View style={estilos.caixaFotoVazia}>
            <Text style={estilos.textoFotoVazia}>Sem foto</Text>
          </View>
        )}

        {/* Exibe nome e e-mail */}
        <View style={estilos.grupoInfo}>
          <Text style={estilos.textoInfo}><Text style={estilos.negrito}>Nome: </Text>{nome}</Text>
          <Text style={estilos.textoInfo}><Text style={estilos.negrito}>E-mail: </Text>{email}</Text>
        </View>

        {/* Botão para voltar à tela de cadastro */}
        <TouchableOpacity style={estilos.botaoPrimario} onPress={() => navigation.goBack()}>
          <Text style={estilos.textoBotaoPrimario}>Voltar</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// Estilos modernos com nomes em português
const estilos = StyleSheet.create({
  // Área segura da tela
  tela: {
    flex: 1,
    backgroundColor: '#f2f4f8',
    padding: 20,
  },
  // Cartão central
  cartao: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    gap: 16,
    // Sombra iOS
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    // Elevação Android
    elevation: 4,
  },
  // Título
  titulo: {
    fontSize: 35,
    fontWeight: '700',
    color: '#0f172a',
    textAlign: 'center',
    marginBottom: 20,
  },
  // Imagem da foto
  imagemFoto: {
    width: 200,
    height: 200,
    borderRadius: 100,
    alignSelf: 'center',
  },
  // Caixa quando não há foto
  caixaFotoVazia: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#cbd5e1',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8fafc',
    alignSelf: 'center',
  },
  // Texto dentro da caixa sem foto
  textoFotoVazia: {
    color: '#64748b',
    fontSize: 14,
  },
  // Grupo de informações do usuário
  grupoInfo: {
    gap: 8,
  },
  // Texto padrão das informações
  textoInfo: {
    fontSize: 18,
    color: '#334155',
  },
  // Destaque em negrito para a chave
  negrito: {
    fontWeight: '700',
    color: '#0f172a',
  },
  // Botão primário
  botaoPrimario: {
    backgroundColor: '#4f46e5',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  // Texto do botão
  textoBotaoPrimario: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});
