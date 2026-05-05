import { act } from 'react'; // Importamos act
import renderer from 'react-test-renderer';
import BotonUCV from './BotonUCV';

describe('Pruebas Unitarias - BotonUCV', () => {
  it('Verifica que el componente renderiza el texto correctamente', async () => {
    const textoPrueba = "Hola UCV";
    let instancia;

    await act(async () => {
      instancia = renderer.create(<BotonUCV titulo={textoPrueba} />);
    });

    const json = instancia.toJSON();
    
    //1.Validamos que el componente no sea nulo
    expect(json).toBeDefined();
    
    //2.Buscamos el elemento Text y validamos su contenido
    const textoEncontrado = instancia.root.findByType('Text');
    expect(textoEncontrado.props.children).toBe(textoPrueba);
  });

  it('Coincide con la instantánea de UI (Snapshot)', async () => {
    let tree;
    await act(async () => {
      tree = renderer.create(<BotonUCV titulo="Test Snapshot" />).toJSON();
    });
    expect(tree).toMatchSnapshot();
  });
});