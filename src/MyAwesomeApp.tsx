import type { CSSProperties } from 'react';

const firstName = 'Bernardo';
const lastName = 'Cornejo';

const favoriteGames = ['Elden Ring', 'Smash', 'Metal Gear'];
const isActive = false;

const address = {
  zipcode: 'ABC-1269',
  country: 'Canadá',
};

const myStyles: CSSProperties = {
  backgroundColor: '#fafaf1',
  borderRadius: 20,
  padding: 10,
};

export const MyAwesomeApp = () => {
  return (
    <div data-testid="div-app">
      <h1 data-testid="first-name-title">{firstName}</h1>
      <h3>{lastName}</h3>

      <p className="mi-clase-favorita">{favoriteGames.join(', ')}</p>
      <p>{2 + 2}</p>

      <h1>{isActive ? 'Activo' : 'No activo'}</h1>

      <p style={myStyles}>{JSON.stringify(address)}</p>
    </div>
  );
};

// export function MyAwesomeApp() {
//     return (
//         <>
//             <h1>Bernardo</h1>
//             <h3>Cornejo</h3>
//         </>
//     );
// }
