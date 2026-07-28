import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function App() {
  const [contador, setContador] = useState(0);

  const limiteMaximo = 10;

  const incrementar = () => {
    if (contador < limiteMaximo) {
      setContador(contador + 1);
    }
  };

  const decrementar = () => {
    if (contador > 0) {
      setContador(contador - 1);
    }
  };

  const resetar = () => {
    setContador(0);
  };

  const lotado = contador === limiteMaximo;

  return (
    <View style={[styles.container, lotado ? styles.fundoLotado : styles.fundoNormal]}>
      <StatusBar style="light" />

      <Text style={styles.titulo}>Contador de Lotação</Text>

      <View style={styles.painelContador}>
        <Text style={styles.numeroContador}>{contador}</Text>
        <Text style={styles.subtexto}>pessoas no local</Text>
      </View>

      {lotado && (
        <View style={styles.alertaContainer}>
          <Text style={styles.alertaTexto}>⚠️ LOTAÇÃO MÁXIMA ATINGIDA!</Text>
        </View>
      )}

      <View style={styles.areaBotoes}>
        <TouchableOpacity 
          style={[styles.botao, styles.botaoMenos]} 
          onPress={decrementar}
        >
          <Text style={styles.textoBotao}>-1 Saiu</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.botao, styles.botaoMais, lotado && styles.botaoDesabilitado]} 
          onPress={incrementar}
          disabled={lotado}
        >
          <Text style={styles.textoBotao}>+1 Entrou</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.botaoReset} onPress={resetar}>
        <Text style={styles.textoReset}>Zerar Contador</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  fundoNormal: {
    backgroundColor: '#0f172a',
  },
  fundoLotado: {
    backgroundColor: '#7f1d1d',
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 40,
  },
  painelContador: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 100,
    width: 200,
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    marginBottom: 30,
  },
  numeroContador: {
    fontSize: 72,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  subtexto: {
    color: '#cbd5e1',
    fontSize: 14,
    marginTop: -5,
  },
  alertaContainer: {
    backgroundColor: '#ef4444',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginBottom: 30,
  },
  alertaTexto: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  areaBotoes: {
    flexDirection: 'row',
    gap: 20,
    width: '100%',
    maxWidth: 320,
  },
  botao: {
    flex: 1,
    height: 60,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },
  botaoMais: {
    backgroundColor: '#22c55e',
  },
  botaoMenos: {
    backgroundColor: '#ef4444',
  },
  botaoDesabilitado: {
    backgroundColor: '#475569',
    opacity: 0.5,
  },
  textoBotao: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  botaoReset: {
    marginTop: 40,
    padding: 10,
  },
  textoReset: {
    color: '#94a3b8',
    fontSize: 14,
    textDecorationLine: 'underline',
  },
});