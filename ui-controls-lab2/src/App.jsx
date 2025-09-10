import { useState } from 'react';
import './App.css';

function App() {
  const [selectedRadio, setSelectedRadio] = useState('option1');
  const [checkboxes, setCheckboxes] = useState({ checkbox1: false, checkbox2: false, checkbox3: false });
  const [textInput, setTextInput] = useState('');
  const [selectedTab, setSelectedTab] = useState(1);
  const [buttonClickCount, setButtonClickCount] = useState(0);
  const [linkClicked, setLinkClicked] = useState(false);
  const [selectedOption, setSelectedOption] = useState('option1');
  const [selectedRow, setSelectedRow] = useState(null);
  const [labelInput, setLabelInput] = useState('');

  const [radioEx1, setRadioEx1] = useState('male');
  const [radioEx2, setRadioEx2] = useState('card');
  const [radioEx3, setRadioEx3] = useState('small');
  const [checkboxEx1, setCheckboxEx1] = useState({ terms: false, newsletter: false });
  const [checkboxEx2, setCheckboxEx2] = useState({ reading: false, sports: false, travel: false });
  const [checkboxEx3, setCheckboxEx3] = useState({ wireless: false, waterproof: false, bluetooth: false });
  const [textEx1, setTextEx1] = useState('');
  const [textEx2, setTextEx2] = useState('');
  const [textEx3, setTextEx3] = useState('');
  const [tabEx1, setTabEx1] = useState(1);
  const [tabEx2, setTabEx2] = useState(1);
  const [tabEx3, setTabEx3] = useState('news');
  const [buttonEx1Count, setButtonEx1Count] = useState(0);
  const [buttonEx2Count, setButtonEx2Count] = useState(0);
  const [buttonEx3Count, setButtonEx3Count] = useState(0);
  const [labelEx1, setLabelEx1] = useState('');
  const [labelEx2, setLabelEx2] = useState('');
  const [labelEx3, setLabelEx3] = useState('');
  const [linkEx1Clicked, setLinkEx1Clicked] = useState(false);
  const [linkEx2Clicked, setLinkEx2Clicked] = useState(false);
  const [linkEx3Clicked, setLinkEx3Clicked] = useState(false);
  const [dropdownEx1, setDropdownEx1] = useState('ukraine');
  const [dropdownEx2, setDropdownEx2] = useState('low_to_high');
  const [dropdownEx3, setDropdownEx3] = useState('12px');
  const [gridEx1Selected, setGridEx1Selected] = useState(null);
  const [gridEx2Selected, setGridEx2Selected] = useState(null);
  const [gridEx3Selected, setGridEx3Selected] = useState(null);

  const data = [
    { id: 1, name: 'Іван Коваль', age: 28, city: 'Київ' },
    { id: 2, name: 'Марія Петренко', age: 34, city: 'Львів' },
    { id: 3, name: 'Олег Сидоренко', age: 45, city: 'Одеса' },
  ];

  const handleCheckboxChange = (key) => {
    setCheckboxes((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleRowSelect = (id) => {
    setSelectedRow(id);
  };

  const handleCheckboxExChange = (setState, key) => {
    setState((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleGridExSelect = (setSelected, id) => {
    setSelected(id);
  };

  return (
    <div className="App">
      <h1>Демонстрація елементів керування інтерфейсом</h1>
      <p>Ця сторінка демонструє різні елементи керування інтерфейсом з описами, інтерактивними прикладами та відображенням поточного стану.</p>

      <section>
        <h2>1. Радіокнопка (Radiobutton)</h2>
        <p>Радіокнопка дозволяє вибрати лише одну опцію з набору взаємовиключних варіантів.</p>
        <h3>Живий приклад:</h3>
        <div className="example-container">
          <label>
            <input type="radio" value="option1" checked={selectedRadio === 'option1'} onChange={() => setSelectedRadio('option1')} />
            Опція 1
          </label>
          <label>
            <input type="radio" value="option2" checked={selectedRadio === 'option2'} onChange={() => setSelectedRadio('option2')} />
            Опція 2
          </label>
          <label>
            <input type="radio" value="option3" checked={selectedRadio === 'option3'} onChange={() => setSelectedRadio('option3')} />
            Опція 3
          </label>
        </div>
        <div className="current-state">Поточний вибір: {selectedRadio === 'option1' ? 'Опція 1' : selectedRadio === 'option2' ? 'Опція 2' : 'Опція 3'}</div>
        <h3>Приклади використання:</h3>
        <div className="usage-example">
          <h4>Приклад 1: Вибір статі</h4>
          <label>
            <input type="radio" name="ex1" value="male" checked={radioEx1 === 'male'} onChange={() => setRadioEx1('male')} />
            Чоловік
          </label>
          <label>
            <input type="radio" name="ex1" value="female" checked={radioEx1 === 'female'} onChange={() => setRadioEx1('female')} />
            Жінка
          </label>
          <label>
            <input type="radio" name="ex1" value="other" checked={radioEx1 === 'other'} onChange={() => setRadioEx1('other')} />
            Інше
          </label>
          <p>Поточний вибір: {radioEx1 === 'male' ? 'Чоловік' : radioEx1 === 'female' ? 'Жінка' : 'Інше'}</p>
        </div>
        <div className="usage-example">
          <h4>Приклад 2: Вибір оплати</h4>
          <label>
            <input type="radio" name="ex2" value="card" checked={radioEx2 === 'card'} onChange={() => setRadioEx2('card')} />
            Кредитна карта
          </label>
          <label>
            <input type="radio" name="ex2" value="paypal" checked={radioEx2 === 'paypal'} onChange={() => setRadioEx2('paypal')} />
            PayPal
          </label>
          <label>
            <input type="radio" name="ex2" value="bank" checked={radioEx2 === 'bank'} onChange={() => setRadioEx2('bank')} />
            Банківський переказ
          </label>
          <p>Поточний вибір: {radioEx2 === 'card' ? 'Кредитна карта' : radioEx2 === 'paypal' ? 'PayPal' : 'Банківський переказ'}</p>
        </div>
        <div className="usage-example">
          <h4>Приклад 3: Вибір розміру</h4>
          <label>
            <input type="radio" name="ex3" value="small" checked={radioEx3 === 'small'} onChange={() => setRadioEx3('small')} />
            Малий
          </label>
          <label>
            <input type="radio" name="ex3" value="medium" checked={radioEx3 === 'medium'} onChange={() => setRadioEx3('medium')} />
            Середній
          </label>
          <label>
            <input type="radio" name="ex3" value="large" checked={radioEx3 === 'large'} onChange={() => setRadioEx3('large')} />
            Великий
          </label>
          <p>Поточний вибір: {radioEx3 === 'small' ? 'Малий' : radioEx3 === 'medium' ? 'Середній' : 'Великий'}</p>
        </div>
      </section>

      <section>
        <h2>2. Прапорець (Checkbox)</h2>
        <p>Прапорець дозволяє вибрати одну або кілька опцій з набору.</p>
        <h3>Живий приклад:</h3>
        <div className="example-container">
          <label>
            <input type="checkbox" checked={checkboxes.checkbox1} onChange={() => handleCheckboxChange('checkbox1')} />
            Прапорець 1
          </label>
          <label>
            <input type="checkbox" checked={checkboxes.checkbox2} onChange={() => handleCheckboxChange('checkbox2')} />
            Прапорець 2
          </label>
          <label>
            <input type="checkbox" checked={checkboxes.checkbox3} onChange={() => handleCheckboxChange('checkbox3')} />
            Прапорець 3
          </label>
        </div>
        <div className="current-state">Поточний вибір: {Object.keys(checkboxes).filter(key => checkboxes[key]).map(key => key === 'checkbox1' ? 'Прапорець 1' : key === 'checkbox2' ? 'Прапорець 2' : 'Прапорець 3').join(', ') || 'Жоден'}</div>
        <h3>Приклади використання:</h3>
        <div className="usage-example">
          <h4>Приклад 1: Угоди</h4>
          <label>
            <input type="checkbox" checked={checkboxEx1.terms} onChange={() => handleCheckboxExChange(setCheckboxEx1, 'terms')} />
            Погоджуюсь з умовами
          </label>
          <label>
            <input type="checkbox" checked={checkboxEx1.newsletter} onChange={() => handleCheckboxExChange(setCheckboxEx1, 'newsletter')} />
            Підписатися на розсилку
          </label>
          <p>Вибрано: {Object.keys(checkboxEx1).filter(key => checkboxEx1[key]).map(key => key === 'terms' ? 'Погоджуюсь з умовами' : 'Підписатися на розсилку').join(', ') || 'Жоден'}</p>
        </div>
        <div className="usage-example">
          <h4>Приклад 2: Хобі</h4>
          <label>
            <input type="checkbox" checked={checkboxEx2.reading} onChange={() => handleCheckboxExChange(setCheckboxEx2, 'reading')} />
            Читання
          </label>
          <label>
            <input type="checkbox" checked={checkboxEx2.sports} onChange={() => handleCheckboxExChange(setCheckboxEx2, 'sports')} />
            Спорт
          </label>
          <label>
            <input type="checkbox" checked={checkboxEx2.travel} onChange={() => handleCheckboxExChange(setCheckboxEx2, 'travel')} />
            Подорожі
          </label>
          <p>Вибрано: {Object.keys(checkboxEx2).filter(key => checkboxEx2[key]).map(key => key === 'reading' ? 'Читання' : key === 'sports' ? 'Спорт' : 'Подорожі').join(', ') || 'Жоден'}</p>
        </div>
        <div className="usage-example">
          <h4>Приклад 3: Фільтри продуктів</h4>
          <label>
            <input type="checkbox" checked={checkboxEx3.wireless} onChange={() => handleCheckboxExChange(setCheckboxEx3, 'wireless')} />
            Бездротовий
          </label>
          <label>
            <input type="checkbox" checked={checkboxEx3.waterproof} onChange={() => handleCheckboxExChange(setCheckboxEx3, 'waterproof')} />
            Водонепроникний
          </label>
          <label>
            <input type="checkbox" checked={checkboxEx3.bluetooth} onChange={() => handleCheckboxExChange(setCheckboxEx3, 'bluetooth')} />
            Bluetooth
          </label>
          <p>Вибрано: {Object.keys(checkboxEx3).filter(key => checkboxEx3[key]).map(key => key === 'wireless' ? 'Бездротовий' : key === 'waterproof' ? 'Водонепроникний' : 'Bluetooth').join(', ') || 'Жоден'}</p>
        </div>
      </section>

      <section>
        <h2>3. Текстове поле (Text input)</h2>
        <p>Текстове поле дозволяє вводити довільний текст.</p>
        <h3>Живий приклад:</h3>
        <input type="text" value={textInput} onChange={(e) => setTextInput(e.target.value)} placeholder="Введіть текст тут" />
        <div className="current-state">Поточне значення: {textInput || 'Порожньо'}</div>
        <h3>Приклади використання:</h3>
        <div className="usage-example">
          <h4>Приклад 1: Ім'я користувача</h4>
          <input type="text" value={textEx1} onChange={(e) => setTextEx1(e.target.value)} placeholder="Ім'я користувача" />
          <p>Поточне значення: {textEx1 || 'Порожньо'}</p>
        </div>
        <div className="usage-example">
          <h4>Приклад 2: Пошук</h4>
          <input type="text" value={textEx2} onChange={(e) => setTextEx2(e.target.value)} placeholder="Пошук..." />
          <p>Поточне значення: {textEx2 || 'Порожньо'}</p>
        </div>
        <div className="usage-example">
          <h4>Приклад 3: Адреса</h4>
          <input type="text" value={textEx3} onChange={(e) => setTextEx3(e.target.value)} placeholder="Адреса доставки" />
          <p>Поточне значення: {textEx3 || 'Порожньо'}</p>
        </div>
      </section>

      <section>
        <h2>4. Вкладки (Tabs)</h2>
        <p>Вкладки дозволяють перемикатися між різними розділами вмісту.</p>
        <h3>Живий приклад:</h3>
        <div className="tab-container">
          <div className={`tab ${selectedTab === 1 ? 'active' : ''}`} onClick={() => setSelectedTab(1)}>Вкладка 1</div>
          <div className={`tab ${selectedTab === 2 ? 'active' : ''}`} onClick={() => setSelectedTab(2)}>Вкладка 2</div>
          <div className={`tab ${selectedTab === 3 ? 'active' : ''}`} onClick={() => setSelectedTab(3)}>Вкладка 3</div>
        </div>
        {selectedTab === 1 && <p>Вміст вкладки 1</p>}
        {selectedTab === 2 && <p>Вміст вкладки 2</p>}
        {selectedTab === 3 && <p>Вміст вкладки 3</p>}
        <div className="current-state">Поточна вкладка: Вкладка {selectedTab}</div>
        <h3>Приклади використання:</h3>
        <div className="usage-example">
          <h4>Приклад 1: Налаштування</h4>
          <div className="tab-container">
            <div className={`tab ${tabEx1 === 1 ? 'active' : ''}`} onClick={() => setTabEx1(1)}>Загальні</div>
            <div className={`tab ${tabEx1 === 2 ? 'active' : ''}`} onClick={() => setTabEx1(2)}>Безпека</div>
          </div>
          {tabEx1 === 1 && <p>Загальні налаштування</p>}
          {tabEx1 === 2 && <p>Налаштування безпеки</p>}
          <p>Поточна вкладка: {tabEx1 === 1 ? 'Загальні' : 'Безпека'}</p>
        </div>
        <div className="usage-example">
          <h4>Приклад 2: Профіль</h4>
          <div className="tab-container">
            <div className={`tab ${tabEx2 === 1 ? 'active' : ''}`} onClick={() => setTabEx2(1)}>Профіль</div>
            <div className={`tab ${tabEx2 === 2 ? 'active' : ''}`} onClick={() => setTabEx2(2)}>Вміст</div>
          </div>
          {tabEx2 === 1 && <p>Вміст профілю</p>}
          {tabEx2 === 2 && <p>Вміст дописів</p>}
          <p>Поточна вкладка: {tabEx2 === 1 ? 'Профіль' : 'Вміст'}</p>
        </div>
        <div className="usage-example">
          <h4>Приклад 3: Новини</h4>
          <div className="tab-container">
            <div className={`tab ${tabEx3 === 'news' ? 'active' : ''}`} onClick={() => setTabEx3('news')}>Новини</div>
            <div className={`tab ${tabEx3 === 'posts' ? 'active' : ''}`} onClick={() => setTabEx3('posts')}>Дописи</div>
          </div>
          {tabEx3 === 'news' && <p>Вміст новин</p>}
          {tabEx3 === 'posts' && <p>Вміст дописів</p>}
          <p>Поточна вкладка: {tabEx3 === 'news' ? 'Новини' : 'Дописи'}</p>
        </div>
      </section>

      <section>
        <h2>5. Кнопка (Button)</h2>
        <p>Кнопка запускає дію при натисканні.</p>
        <h3>Живий приклад:</h3>
        <button onClick={() => setButtonClickCount((prev) => prev + 1)}>Натисніть мене</button>
        <div className="current-state">Кількість натискань: {buttonClickCount}</div>
        <h3>Приклади використання:</h3>
        <div className="usage-example">
          <h4>Приклад 1: Відправити</h4>
          <button onClick={() => setButtonEx1Count((prev) => prev + 1)}>Відправити</button>
          <p>Кількість натискань: {buttonEx1Count}</p>
        </div>
        <div className="usage-example">
          <h4>Приклад 2: Додати до кошика</h4>
          <button onClick={() => setButtonEx2Count((prev) => prev + 1)}>Додати до кошика</button>
          <p>Кількість натискань: {buttonEx2Count}</p>
        </div>
        <div className="usage-example">
          <h4>Приклад 3: Увійти</h4>
          <button onClick={() => setButtonEx3Count((prev) => prev + 1)}>Увійти</button>
          <p>Кількість натискань: {buttonEx3Count}</p>
        </div>
      </section>

      <section>
        <h2>6. Текстова мітка (Text label)</h2>
        <p>Текстова мітка надає контекст для елемента форми (клік на мітку фокусує пов'язане поле).</p>
        <h3>Живий приклад:</h3>
        <label htmlFor="exampleInput">Це мітка:</label>
        <input id="exampleInput" type="text" value={labelInput} onChange={(e) => setLabelInput(e.target.value)} placeholder="Введіть щось" />
        <div className="current-state">Поточне значення: {labelInput || 'Порожньо'}</div>
        <h3>Приклади використання:</h3>
        <div className="usage-example">
          <h4>Приклад 1: Ім'я</h4>
          <label htmlFor="ex1name">Ім'я:</label>
          <input id="ex1name" type="text" value={labelEx1} onChange={(e) => setLabelEx1(e.target.value)} />
          <p>Поточне значення: {labelEx1 || 'Порожньо'}</p>
        </div>
        <div className="usage-example">
          <h4>Приклад 2: Електронна пошта</h4>
          <label htmlFor="ex2email">Електронна пошта: *Обов'язкове</label>
          <input id="ex2email" type="email" value={labelEx2} onChange={(e) => setLabelEx2(e.target.value)} />
          <p>Поточне значення: {labelEx2 || 'Порожньо'}</p>
        </div>
        <div className="usage-example">
          <h4>Приклад 3: Пароль</h4>
          <label htmlFor="ex3password">Пароль:</label>
          <input id="ex3password" type="password" value={labelEx3} onChange={(e) => setLabelEx3(e.target.value)} />
          <p>Поточне значення: {labelEx3 || 'Порожньо'}</p>
        </div>
      </section>

      <section>
        <h2>7. Посилання (Link)</h2>
        <p>Посилання перенаправляє на іншу сторінку чи ресурс.</p>
        <h3>Живий приклад:</h3>
        <a href="https://example.com" target="_blank" rel="noopener noreferrer" onClick={() => setLinkClicked(true)}>Відвідати Example.com</a>
        <div className="current-state">Натиснуто: {linkClicked ? 'Так' : 'Ні'}</div>
        <h3>Приклади використання:</h3>
        <div className="usage-example">
          <h4>Приклад 1: Навігація</h4>
          <a href="#" onClick={(e) => { e.preventDefault(); setLinkEx1Clicked(true); }}>Головна</a> | 
          <a href="#" onClick={(e) => { e.preventDefault(); setLinkEx1Clicked(true); }}>Про нас</a>
          <p>Натиснуто: {linkEx1Clicked ? 'Так' : 'Ні'}</p>
        </div>
        <div className="usage-example">
          <h4>Приклад 2: Читати далі</h4>
          <a href="#" onClick={(e) => { e.preventDefault(); setLinkEx2Clicked(true); }}>Читати далі</a>
          <p>Натиснуто: {linkEx2Clicked ? 'Так' : 'Ні'}</p>
        </div>
        <div className="usage-example">
          <h4>Приклад 3: Email</h4>
          <a href="mailto:support@example.com" onClick={(e) => { e.preventDefault(); setLinkEx3Clicked(true); }}>Зв'язатися з підтримкою</a>
          <p>Натиснуто: {linkEx3Clicked ? 'Так' : 'Ні'}</p>
        </div>
      </section>

      <section>
        <h2>8. Спливаюча підказка (Tooltip)</h2>
        <p>Спливаюча підказка показує додаткову інформацію при наведенні.</p>
        <h3>Живий приклад:</h3>
        <span title="Це спливаюча підказка">Наведіть на мене</span>
        <h3>Приклади використання:</h3>
        <div className="usage-example">
          <h4>Приклад 1: Іконка</h4>
          <span title="Зберегти документ">💾 (Наведіть)</span>
        </div>
        <div className="usage-example">
          <h4>Приклад 2: Аббревіатура</h4>
          <abbr title="Мова розмітки гіпертексту">HTML (Наведіть)</abbr>
        </div>
        <div className="usage-example">
          <h4>Приклад 3: Кнопка</h4>
          <button title="Натисніть для відправки">Відправити (Наведіть)</button>
        </div>
      </section>

      <section>
        <h2>9. Випадаючий список (Dropdown list)</h2>
        <p>Випадаючий список дозволяє вибрати одну опцію зі списку.</p>
        <h3>Живий приклад:</h3>
        <select value={selectedOption} onChange={(e) => setSelectedOption(e.target.value)}>
          <option value="option1">Опція 1</option>
          <option value="option2">Опція 2</option>
          <option value="option3">Опція 3</option>
        </select>
        <div className="current-state">Поточний вибір: {selectedOption === 'option1' ? 'Опція 1' : selectedOption === 'option2' ? 'Опція 2' : 'Опція 3'}</div>
        <h3>Приклади використання:</h3>
        <div className="usage-example">
          <h4>Приклад 1: Країна</h4>
          <select value={dropdownEx1} onChange={(e) => setDropdownEx1(e.target.value)}>
            <option value="ukraine">Україна</option>
            <option value="canada">Канада</option>
          </select>
          <p>Поточний вибір: {dropdownEx1 === 'ukraine' ? 'Україна' : 'Канада'}</p>
        </div>
        <div className="usage-example">
          <h4>Приклад 2: Сортування</h4>
          <select value={dropdownEx2} onChange={(e) => setDropdownEx2(e.target.value)}>
            <option value="low_to_high">Від дешевих до дорогих</option>
            <option value="high_to_low">Від дорогих до дешевих</option>
          </select>
          <p>Поточний вибір: {dropdownEx2 === 'low_to_high' ? 'Від дешевих до дорогих' : 'Від дорогих до дешевих'}</p>
        </div>
        <div className="usage-example">
          <h4>Приклад 3: Розмір шрифту</h4>
          <select value={dropdownEx3} onChange={(e) => setDropdownEx3(e.target.value)}>
            <option value="12px">12px</option>
            <option value="16px">16px</option>
            <option value="20px">20px</option>
          </select>
          <p>Поточний вибір: {dropdownEx3}</p>
        </div>
      </section>

      <section>
        <h2>10. Таблиця даних (Data grid)</h2>
        <p>Таблиця даних відображає табличні дані у вигляді рядків і стовпців.</p>
        <h3>Живий приклад:</h3>
        <table border="1">
          <thead>
            <tr>
              <th>Ім'я</th>
              <th>Вік</th>
              <th>Місто</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr key={row.id} onClick={() => handleRowSelect(row.id)} style={{ cursor: 'pointer', backgroundColor: selectedRow === row.id ? '#d1e7dd' : 'transparent' }}>
                <td>{row.name}</td>
                <td>{row.age}</td>
                <td>{row.city}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="current-state">ID вибраного рядка: {selectedRow || 'Жоден'}</div>
        <h3>Приклади використання:</h3>
        <div className="usage-example">
          <h4>Приклад 1: Співробітники</h4>
          <table border="1">
            <thead>
              <tr><th>Ім'я</th><th>Роль</th></tr>
            </thead>
            <tbody>
              <tr onClick={() => handleGridExSelect(setGridEx1Selected, 1)} style={{ cursor: 'pointer', backgroundColor: gridEx1Selected === 1 ? '#d1e7dd' : 'transparent' }}>
                <td>Іван</td><td>Адмін</td>
              </tr>
              <tr onClick={() => handleGridExSelect(setGridEx1Selected, 2)} style={{ cursor: 'pointer', backgroundColor: gridEx1Selected === 2 ? '#d1e7dd' : 'transparent' }}>
                <td>Марія</td><td>Менеджер</td>
              </tr>
            </tbody>
          </table>
          <p>ID вибраного: {gridEx1Selected || 'Жоден'}</p>
        </div>
        <div className="usage-example">
          <h4>Приклад 2: Товари</h4>
          <table border="1">
            <thead>
              <tr><th>Товар</th><th>Запас</th></tr>
            </thead>
            <tbody>
              <tr onClick={() => handleGridExSelect(setGridEx2Selected, 1)} style={{ cursor: 'pointer', backgroundColor: gridEx2Selected === 1 ? '#d1e7dd' : 'transparent' }}>
                <td>Телефон</td><td>100</td>
              </tr>
              <tr onClick={() => handleGridExSelect(setGridEx2Selected, 2)} style={{ cursor: 'pointer', backgroundColor: gridEx2Selected === 2 ? '#d1e7dd' : 'transparent' }}>
                <td>Ноутбук</td><td>50</td>
              </tr>
            </tbody>
          </table>
          <p>ID вибраного: {gridEx2Selected || 'Жоден'}</p>
        </div>
        <div className="usage-example">
          <h4>Приклад 3: Користувачі</h4>
          <table border="1">
            <thead>
              <tr><th>Користувач</th><th>Бали</th></tr>
            </thead>
            <tbody>
              <tr onClick={() => handleGridExSelect(setGridEx3Selected, 1)} style={{ cursor: 'pointer', backgroundColor: gridEx3Selected === 1 ? '#d1e7dd' : 'transparent' }}>
                <td>Аліса</td><td>95</td>
              </tr>
              <tr onClick={() => handleGridExSelect(setGridEx3Selected, 2)} style={{ cursor: 'pointer', backgroundColor: gridEx3Selected === 2 ? '#d1e7dd' : 'transparent' }}>
                <td>Боб</td><td>80</td>
              </tr>
            </tbody>
          </table>
          <p>ID вибраного: {gridEx3Selected || 'Жоден'}</p>
        </div>
      </section>
    </div>
  );
}

export default App;