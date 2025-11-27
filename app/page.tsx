import Main from '../components/Main';

export default function Home() {
  return (
    <main>
      <Main />
    </main>
  );
}

// // const todosArray = []; //sayfa yenilenince boş array dönüyor bu yüzden.

// localStorage.setItem('todos', JSON.stringify(todosArray));
// // aktardığımız değerler bir arrayda saklanmış olacak. //stringfy kullanmak zorundayız.
// const storage = JSON.parse(localStorage.getItem('todos'));
// // dönerken ise tekrar çevirmemiz gerekiyor çünkü stringfyda işlem yapamıyoruz.
// // parse methodu stringi eski haline geri getirir.

// form.addEventListener('submit', function (e) {
//   e.preventDefault(); //form submit edilince sayfanın yenilenmesini engeller.
//   todosArray.push(input.value);
//   localStorage.setItem('todos', JSON.stringify(todosArray));
//   todoMaker(input.value);
//   input.value = ''; //iletildikten sonra boş kalmasını sağlar.
// });

// for (let i = 0; i < storage.length; i++) {
//   todoMaker(storage[i]);
// } // artık refresh ettikçe silinmiyor.

// button.addEventListener('click', function () {
//   localStorage.clear(); //sadece bunu yapmamız yetmiyor, boş bir array de başlatmamız gerekiyor.
//   todosArray = []; //temizledikten sonra arraye başlangıç değeri vermemiz gerekti.
//   while (todoList.firstChild) {
//     todoList.removeChild(todoList.firstChild);
//   }
// });

// localStorage // setItem, getItem, removeItem, clear
// localStorage array'e ihtiyaç duyar.
// localStorage stringlerle çalışır.
// JSON.stringify static method converts a JavaScript value to a JSON string.

// body {
//   padding: 15px;
// }

// #title {
//   padding: 10px;
//   font-size: 36px;
//   border: 2px solid #fff;
//   width: 200px;
// }

// #todo-header {
//   font-size: 24px;
// }

// ul {
//   list-style: none;
//   padding-left: 0;
//   width: 200px;
// }

// li {
//   color: #333;
//   background-color: rgba(255, 255, 255, 0.5);
//   padding: 15px;
//   margin-bottom: 15px;
//   border-radius: 5px;
// }
