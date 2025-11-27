import { useState } from 'react';
import {
  Image,
  StyleSheet,
  TextInput,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import type { RootStackParamList } from '../../App';

type CadastroNavigation = NativeStackNavigationProp<RootStackParamList, 'Cadastro'>;

export default function Cadastro() {
  // Navegação para a tela de Perfil
  const navigation = useNavigation<CadastroNavigation>();
  // Estado para o campo de nome
  const [nome, setNome] = useState('');
  // Estado para o campo de e-mail
  const [email, setEmail] = useState('');
  // Estado para guardar a URI da foto capturada
  const [foto, setFoto] = useState<string | undefined>(undefined);

  // Função que solicita permissão da câmera e abre a câmera para capturar a foto
  const tirarFoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      alert('Permissão negada para acessar a câmera!');
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });
    if (!result.canceled) {
      setFoto(result.assets[0].uri);
    }
  };

  // Função que navega para a tela Perfil enviando os dados
  const verPerfil = () => {
    navigation.navigate('Perfil', { nome, email, foto });
  };

  // Layout da tela com estilização moderna e componentes customizados
  return (
    <SafeAreaView style={estilos.tela}>
      <ScrollView contentContainerStyle={estilos.areaRolagem}>
        <View style={estilos.cartao}>
          <Text style={estilos.titulo}>Cadastro de Perfil</Text>

          {/* Campo de Nome */}
          <View style={estilos.grupoCampo}>
            <TextInput
              placeholder="Digite seu nome"
              value={nome}
              onChangeText={setNome}
              style={estilos.campoEntrada}
            />
          </View>

          {/* Campo de E-mail */}
          <View style={estilos.grupoCampo}>
            <TextInput
              placeholder="Digite seu e-mail"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
              style={estilos.campoEntrada}
            />
          </View>

          {/* Botão para abrir a câmera e capturar a foto */}
          <TouchableOpacity style={estilos.botaoSecundario} onPress={tirarFoto}>
            <Text style={estilos.textoBotaoSecundario}>Tirar Foto</Text>
          </TouchableOpacity>

          {/* Pré-visualização da foto capturada */}
          {foto ? (
            <Image source={{ uri: foto }} style={estilos.imagemFoto} />
          ) : (
            <View style={estilos.caixaFotoVazia}>
              <Text style={estilos.textoFotoVazia}>Nenhuma foto capturada</Text>
            </View>
          )}

          {/* Botão para navegar para a tela de Perfil com os dados */}
          <TouchableOpacity style={estilos.botaoPrimario} onPress={verPerfil}>
            <Text style={estilos.textoBotaoPrimario}>Ver Perfil</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// Estilos modernos com nomes em português
const estilos = StyleSheet.create({
  // Área segura da tela
  tela: {
    flex: 1,
    backgroundColor: '#f2f4f8',
  },
  // Conteúdo rolável para acomodar telas menores
  areaRolagem: {
    padding: 20,
  },
  // Cartão central com sombra e cantos arredondados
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
  // Título da tela
  titulo: {
    fontSize: 35,
    fontWeight: '700',
    color: '#0f172a',
    textAlign: 'center',
    marginBottom: 20,
  },
  // Grupo de campo (rótulo + input)
  grupoCampo: {
    gap: 8,
  },
  // Campo de entrada de texto
  campoEntrada: {
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: '#fafafa',
  },
  // Botão primário para ações principais
  botaoPrimario: {
    backgroundColor: '#4f46e5',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  // Texto do botão primário
  textoBotaoPrimario: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  // Botão secundário (ex.: tirar foto)
  botaoSecundario: {
    backgroundColor: '#e0e7ff',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  // Texto do botão secundário
  textoBotaoSecundario: {
    color: '#3730a3',
    fontSize: 16,
    fontWeight: '700',
  },
  // Imagem da foto capturada
  imagemFoto: {
    width: 200,
    height: 200,
    borderRadius: 100,
    alignSelf: 'center',
  },
  // Caixa de placeholder quando não há foto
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
  // Texto do placeholder de foto
  textoFotoVazia: {
    color: '#64748b',
    fontSize: 14,
  },
});
