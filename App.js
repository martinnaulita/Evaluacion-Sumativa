import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
const Futbol = [
  { pregunta: '¿Cuántos jugadores tiene un equipo de fútbol en el campo??',
    opciones: ['9', '10', '11', '12'], correcta: 2 },
  { pregunta: '¿Qué país ganó el Mundial de fútbol de 2022?',
    opciones: ['Brasil', 'Argentina', 'Francia', 'Alemania'], correcta: 1 },
  { pregunta: 'Quién es conocido como "La Pulga"',
    opciones: ['Cristiano Ronaldo', 'Neymar', 'Lionel Messi', 'Mbappé'], correcta: 2 },
  { pregunta: '¿Cuánto dura un partido de fútbol reglamentario?',
    opciones: ['80 minutos', '90 minutos', '100 minutos', '120 minutos'], correcta: 1 },
  { pregunta: '¿Qué selección ha ganado más Copas Mundiales masculinas?',
    opciones: ['Argentina', 'Alemania', 'Italia', 'Brasil'], correcta: 3 },
];

const Peliculas = [
  { pregunta: '¿Cómo se llama el muñeco vaquero de Toy Story?',
    opciones: ['Buzz Lightyear', 'Woody', 'Rex', 'Andy'], correcta: 1 },
  { pregunta: '¿Cuál es el nombre del reino de Elsa en Frozen?',
    opciones: ['Narnia', 'Arendelle', 'Genovia', 'Agrabah'], correcta: 1 },
  { pregunta: '¿Cómo se llama el mago protagonista de Harry Potter?',
    opciones: ['Ron Weasley', 'Draco Malfoy', 'Harry Potter', 'Neville Longbottom'], correcta: 2 },
  { pregunta: '¿Qué animal es Simba en del Rey León?',
    opciones: ['Tigre', 'León', 'Leopardo', 'Jaguar'], correcta: 1 },
  { pregunta: '¿En qué película aparece el personaje Jack Sparrow?',
    opciones: ['Titanic', 'Avatar', 'Piratas del Caribe', 'Jurassic Park'], correcta: 2 },
];
export default function App() {
  const [pantalla, setPantalla] = useState(1);      // pantalla visible (1 a 5)
  const [tema, setTema] = useState(null);           // 'Futbol' o 'Peliculas'
  const [indice, setIndice] = useState(0);          // pregunta actual (0 a 4)
  const [seleccion, setSeleccion] = useState(null); // opción tocada (null = sin responder)
  const [correctas, setCorrectas] = useState(0);    // aciertos = puntaje
  const [incorrectas, setIncorrectas] = useState(0);

  // Elegimos el arreglo de preguntas según el tema (condicional)
  let preguntas = [];
  if (tema === 'Futbol') {
    preguntas =   Futbol;
  } else if (tema === 'Peliculas') {
    preguntas = Peliculas;
  }
  const actual = preguntas[indice]; // pregunta que se muestra

  // ← Los pasos 4 a 8 se pegan aquí, uno debajo de otro
    function elegirTema(t) {
    setTema(t);
    setIndice(0);
    setSeleccion(null);
    setCorrectas(0);
    setIncorrectas(0);
    if (t === 'Futbol') {
      setPantalla(3);
    } else {
      setPantalla(4);
    }
  }

  function responder(i) {
    setSeleccion(i); // guardamos qué opción tocó
    if (i === actual.correcta) {
      setCorrectas(correctas + 1);
    } else {
      setIncorrectas(incorrectas + 1);
    }
  }

  function siguiente() {
    if (indice < preguntas.length - 1) {
      setIndice(indice + 1);
      setSeleccion(null);
    } else {
      setPantalla(5);
    }
  }

  function volverAJugar() {
    setTema(null);
    setIndice(0);
    setSeleccion(null);
    setCorrectas(0);
    setIncorrectas(0);
    setPantalla(2);
  }
    if (pantalla === 1) {
    return (
      <View style={styles.contenedor}>
        <Text style={styles.logo}>🎮</Text>
        <Text style={styles.titulo}>QuizZone</Text>
        <Text style={styles.subtitulo}>¡Demuestra cuánto sabes!</Text>
        <Button title="Comenzar" onPress={() => setPantalla(2)} />
      </View>
    );
  }

  if (pantalla === 2) {
    return (
      <View style={styles.contenedor}>
        <Text style={styles.titulo}>Selecciona un tema</Text>
        <View style={styles.espacio}>
          <Button title="🎮 Futbol" onPress={() => elegirTema('Futbol')} />
        </View>
        <View style={styles.espacio}>
          <Button title="🌸 Peliculas" onPress={() => elegirTema('Peliculas')} />
        </View>
        <View style={styles.espacio}>
          <Button title="Atrás" color="#7a869a" onPress={() => setPantalla(1)} />
        </View>
      </View>
    );
  }
    if (pantalla === 3 || pantalla === 4) {
    let mensaje = '';
    if (seleccion !== null) {
      if (seleccion === actual.correcta) {
        mensaje = '¡Correcto! 🎉';
      } else {
        mensaje = 'Incorrecto. La respuesta era: ' + actual.opciones[actual.correcta];
      }
    }

    return (
      <View style={styles.contenedor}>
        <Text style={styles.tema}>
          {tema === 'Futbol' ? '🎮 Futbol' : '🌸 Peliculas'}
        </Text>
        <Text style={styles.contador}>
          Pregunta {indice + 1} de {preguntas.length} · Puntaje: {correctas}
        </Text>

        <View style={styles.tarjeta}>
          <Text style={styles.pregunta}>{actual.pregunta}</Text>
        </View>

        <View style={styles.espacio}>
          <Button title={'A. ' + actual.opciones[0]}
            onPress={() => responder(0)} disabled={seleccion !== null} />
        </View>
        <View style={styles.espacio}>
          <Button title={'B. ' + actual.opciones[1]}
            onPress={() => responder(1)} disabled={seleccion !== null} />
        </View>
        <View style={styles.espacio}>
          <Button title={'C. ' + actual.opciones[2]}
            onPress={() => responder(2)} disabled={seleccion !== null} />
        </View>
        <View style={styles.espacio}>
          <Button title={'D. ' + actual.opciones[3]}
            onPress={() => responder(3)} disabled={seleccion !== null} />
        </View>

        {seleccion !== null && (
          <View>
            <Text style={seleccion === actual.correcta ? styles.bien : styles.mal}>
              {mensaje}
            </Text>
            <Button
              title={indice < preguntas.length - 1 ? 'Siguiente' : 'Ver resultados'}
              color="#239455"
              onPress={siguiente}
            />
          </View>
        )}
      </View>
    );
  }
    let mensajeFinal = '';
  if (correctas >= 4) {
    mensajeFinal = '¡Excelente! Tienes grandes conocimientos 🏆';
  } else if (correctas >= 3) {
    mensajeFinal = '¡Muy bien! Casi lo logras 👏';
  } else {
    mensajeFinal = '¡Sigue practicando! 💪';
  }

  return (
    <View style={styles.contenedor}>
      <Text style={styles.logo}>🏆</Text>
      <Text style={styles.titulo}>¡Juego terminado!</Text>

      <View style={styles.tarjeta}>
        <Text style={styles.etiqueta}>Tu puntaje</Text>
        <Text style={styles.puntaje}>{correctas} / {preguntas.length}</Text>
      </View>

      <View style={styles.fila}>
        <View style={styles.mini}>
          <Text style={styles.etiqueta}>Correctas</Text>
          <Text style={styles.miniValor}>{correctas}</Text>
        </View>
        <View style={styles.mini}>
          <Text style={styles.etiqueta}>Incorrectas</Text>
          <Text style={styles.miniValor}>{incorrectas}</Text>
        </View>
      </View>

      <Text style={styles.final}>{mensajeFinal}</Text>
      <Button title="Volver a jugar" onPress={volverAJugar} />
    </View>
  );
}// ← llave que cierra la función App()

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 25,
    paddingVertical: 30,
    backgroundColor: '#eaf0fa',
  },

  logo: {
    fontSize: 76,
    textAlign: 'center',
    marginBottom: 18,
  },

  titulo: {
    fontSize: 34,
    fontWeight: '900',
    textAlign: 'center',
    color: '#142d59',
    marginBottom: 12,
    letterSpacing: 0.5,
  },

  subtitulo: {
    fontSize: 17,
    textAlign: 'center',
    color: '#64748b',
    marginBottom: 35,
    lineHeight: 25,
  },

  espacio: {
    marginBottom: 16,
  },

  tema: {
    fontSize: 25,
    fontWeight: '900',
    textAlign: 'center',
    color: '#244c99',
    marginBottom: 12,
  },

  contador: {
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
    color: '#71809a',
    marginVertical: 15,
    backgroundColor: '#ffffff',
    padding: 12,
    borderRadius: 14,
    overflow: 'hidden',
  },

  tarjeta: {
    backgroundColor: '#ffffff',
    padding: 25,
    borderRadius: 22,
    marginBottom: 22,
    borderWidth: 1,
    borderColor: '#dce6f5',
    shadowColor: '#173b75',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.10,
    shadowRadius: 12,
    elevation: 5,
  },

  pregunta: {
    fontSize: 21,
    fontWeight: '800',
    textAlign: 'center',
    color: '#1e3152',
    lineHeight: 31,
  },

  bien: {
    fontSize: 17,
    fontWeight: '800',
    textAlign: 'center',
    color: '#168653',
    backgroundColor: '#e0f7eb',
    padding: 14,
    borderRadius: 14,
    marginVertical: 15,
    overflow: 'hidden',
  },

  mal: {
    fontSize: 17,
    fontWeight: '800',
    textAlign: 'center',
    color: '#c03939',
    backgroundColor: '#fde8e8',
    padding: 14,
    borderRadius: 14,
    marginVertical: 15,
    overflow: 'hidden',
  },

  etiqueta: {
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
    color: '#71809a',
  },

  puntaje: {
    fontSize: 52,
    fontWeight: '900',
    textAlign: 'center',
    color: '#315fca',
    marginVertical: 12,
  },

  fila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 14,
  },

  mini: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingVertical: 22,
    paddingHorizontal: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#dce6f5',
    shadowColor: '#173b75',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
  },

  miniValor: {
    fontSize: 32,
    fontWeight: '900',
    textAlign: 'center',
    color: '#244c99',
    marginTop: 10,
  },

  final: {
    fontSize: 19,
    fontWeight: '800',
    textAlign: 'center',
    color: '#244c99',
    marginVertical: 25,
    lineHeight: 29,
  },
});



