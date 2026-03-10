import { useEffect, useState } from 'react';
import { DigimonCard } from '../Card/DigimonCard';

export const CrudForm = () => {
  const [inputName, setInputName] = useState('');
  const [inputImage, setInputImage] = useState('');
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(false); // ignorar este, me guié de mis notas
  const [error, setError] = useState(false);

  useEffect(() => {
    const getData = async () => {
      setLoading(true);
      setError(false);

      try {
        const res = await fetch('https://digi-api.com/api/v1/digimon?pageSize=10');
        if (!res.ok) throw new Error('No results');
        const data = await res.json();
        setList(data.content);
      } catch (error) {
        console.error(error);
        setError(true);
        setList([]);
      } finally {
        setLoading(false);
      }
    };
    getData();
  }, []);

  const handleDelete = (idToDelete) => {
    setList((listFiltered) =>
      listFiltered.filter((digimon) => String(digimon.id) !== String(idToDelete))
    );
  };

  // const deleteUser = (id) => {
  //   const usersFiltered = users.filter((_, index) => index !== id);
  //   setUsers(usersFiltered);
  // };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!inputName.trim() || !inputImage.trim()) return;

    const newDigimon = {
      id: generateLocalId(list),
      name: inputName.trim(),
      image: inputImage.trim(),
    };

    setList((prev) => [...prev, newDigimon]);
    setInputName('');
    setInputImage('');
  };

  // ID incremental
  function generateLocalId(currentList) {
    const numericIds = currentList
      .map((digimon) => Number(digimon.id))
      .filter((id) => Number.isInteger(id));

    return numericIds.length ? Math.max(...numericIds) + 1 : 1;
  }

  return (
    <>
      <div>
        <form onSubmit={onSubmit}>
          <input
            type="text"
            placeholder="Nombre del Digimon"
            value={inputName}
            onChange={(e) => setInputName(e.target.value)}
          />
          <input
            type="url"
            placeholder="URL de la imagen"
            value={inputImage}
            onChange={(e) => setInputImage(e.target.value)}
          />
          <button type="submit">Agregar</button>
        </form>
        {!inputName.trim() && <p>Hey, tienes el Nombre vacío</p>}
        {!inputImage.trim() && <p>Hey, tienes la URL vacía</p>}
      </div>

      <div>
        {error}
        {loading && <p>Cargando...</p>}
        {list.map((digimon) => (
          <DigimonCard
            key={digimon.id}
            id={digimon.id}
            name={digimon.name}
            image={digimon.image}
            handleDelete={handleDelete}
          />
        ))}
      </div>
    </>
  );
};
