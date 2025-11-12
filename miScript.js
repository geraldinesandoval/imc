class CalculadoraIMC {

    calcularIMC(pesoKg, alturaM) {
        if (alturaM <= 0 || pesoKg <= 0) {
            //marca error si los valores no son validos
            throw new Error('El peso y la altura deben ser valores positivos.');
        }
        return pesoKg / (alturaM * alturaM);
    }

    clasificarIMC(imc) {
        let categoria, mensaje;

        if (imc < 18.5) {
            categoria = 'Bajo Peso';
            mensaje = '¡Estás bajo peso! Considera consultar a un especialista en nutrición para una dieta balanceada.';
        } else if (imc < 25) {
            categoria = 'Normal';
            mensaje = '¡Felicidades! Tu peso está en un rango saludable. ¡Sigue así!';
        } else if (imc < 30) {
            categoria = 'Sobrepeso';
            mensaje = 'Estás en sobrepeso. Es un buen momento para enfocarte en mejorar tu dieta y aumentar la actividad física.';
            categoria = 'Obesidad';
            mensaje = 'Tu IMC indica obesidad. Es crucial consultar a un médico para evaluar tu salud y establecer un plan.';
        }

        return { categoria, mensaje };
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const calculadora = new CalculadoraIMC();
    const botonCalcular = document.getElementById('btn'); 
    const resultadoDiv = document.getElementById('result'); 

    if (botonCalcular) {
        botonCalcular.addEventListener('click', () => {
            const peso = parseFloat(document.getElementById('peso').value);    
            const altura = parseFloat(document.getElementById('altura').value); 

            if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
                resultadoDiv.innerHTML = '<p class="error">Ingresa valores válidos de peso (kg) y altura (m).</p>';
                return;
            }

            try {
                const imc = calculadora.calcularIMC(peso, altura);
                const clasificacion = calculadora.clasificarIMC(imc);
                resultadoDiv.innerHTML = `
                    <h3 class="imc-valor">Tu IMC es: ${imc.toFixed(2)}</h3>
                    <div class="categoria-box">
                        <p>Categoría: ${clasificacion.categoria}</p>
                        <p>${clasificacion.mensaje}</p>
                    </div>
                `;

            } catch (error) {
                resultadoDiv.innerHTML = `<p class="error">Error: ${error.message}</p>`;
            }
        });
    }
});