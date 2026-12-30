
/* ===================================
   1. 판매할 티켓 정보 만들기
=================================== */

// 티켓마다 이름, 종류, 가격, 날짜, 사진을 정해요.
const tickets = [
  {
    id: 1,
    name: "뮤직 페스티벌",
    category: "콘서트",
    price: 55000,
    date: "2027년 1월 15일",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600"
  },
  {
    id: 2,
    name: "영화 관람권",
    category: "영화",
    price: 15000,
    date: "2027년 1월 20일",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600"
  },
  {
    id: 3,
    name: "축구 경기 관람",
    category: "스포츠",
    price: 35000,
    date: "2027년 2월 10일",
    image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=600"
  },
  {
    id: 4,
    name: "미술 특별 전시",
    category: "전시",
    price: 12000,
    date: "2027년 2월 15일",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600"
  },
  {
    id: 5,
    name: "라이브 콘서트",
    category: "콘서트",
    price: 70000,
    date: "2027년 3월 5일",
    image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=600"
  },
  {
    id: 6,
    name: "영화 특별 상영",
    category: "영화",
    price: 18000,
    date: "2027년 3월 12일",
    image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=600"
  }
];


/* ===================================
   2. 필요한 HTML 요소 가져오기
=================================== */

// HTML에 있는 요소를 자바스크립트로 가져와요.
const ticketList = document.getElementById("ticketList");

const searchInput = document.getElementById("searchInput");

const emptyMessage = document.getElementById("emptyMessage");

const cartList = document.getElementById("cartList");

const cartCount = document.getElementById("cartCount");

const totalPrice = document.getElementById("totalPrice");

const checkoutButton = document.getElementById("checkoutButton");


// 장바구니에 담긴 티켓을 저장하는 공간이에요.
let cart = [];

// 현재 선택된 티켓 종류예요.
let selectedCategory = "전체";


/* ===================================
   3. 가격을 보기 좋게 바꾸기
=================================== */

function formatPrice(price) {

  // 1000을 1,000처럼 표시해요.
  return price.toLocaleString("ko-KR") + "원";

}


/* ===================================
   4. 티켓 목록 보여주기
=================================== */

function showTickets() {

  // 검색창에 적힌 글자를 가져와요.
  const keyword = searchInput.value.trim().toLowerCase();

  // 검색어와 종류에 맞는 티켓만 골라요.
  const filteredTickets = tickets.filter(ticket => {

    const matchesName = ticket.name
      .toLowerCase()
      .includes(keyword);

    const matchesCategory =
      selectedCategory === "전체" ||
      ticket.category === selectedCategory;

    return matchesName && matchesCategory;

  });

  // 이전에 보여주던 티켓을 지워요.
  ticketList.innerHTML = "";

  // 검색 결과가 없는 경우
  if (filteredTickets.length === 0) {

    emptyMessage.style.display = "block";

    return;

  }

  emptyMessage.style.display = "none";

  // 티켓 하나씩 화면에 보여줘요.
  filteredTickets.forEach(ticket => {

    const card = document.createElement("article");

    card.className = "ticket-card";

    // 티켓 카드 안에 내용을 넣어요.
    card.innerHTML = `
      <img
        class="ticket-image"
        src="${ticket.image}"
        alt="${ticket.name}"
      >

      <div class="ticket-info">

        <span class="ticket-category">
          ${ticket.category}
        </span>

        <h3>${ticket.name}</h3>

        <p class="ticket-date">
          📅 ${ticket.date}
        </p>

        <div class="ticket-bottom">

          <span class="ticket-price">
            ${formatPrice(ticket.price)}
          </span>

          <button
            class="add-button"
            data-id="${ticket.id}"
          >
            + 담기
          </button>

        </div>

      </div>
    `;

    // 완성된 티켓 카드를 화면에 추가해요.
    ticketList.appendChild(card);

  });

}


/* ===================================
   5. 티켓 장바구니에 담기
=================================== */

function addToCart(id) {

  // 선택한 티켓 정보를 찾아요.
  const ticket = tickets.find(item => item.id === id);

  if (!ticket) return;

  // 이미 장바구니에 있는 티켓인지 확인해요.
  const existingItem = cart.find(item => item.id === id);

  if (existingItem) {

    // 이미 있다면 개수를 1개 늘려요.
    existingItem.quantity++;

  } else {

    // 없다면 새 티켓을 장바구니에 추가해요.
    cart.push({
      ...ticket,
      quantity: 1
    });

  }

  // 장바구니 화면을 다시 그려요.
  updateCart();

}


/* ===================================
   6. 장바구니 화면 만들기
=================================== */

function updateCart() {

  // 기존 장바구니 내용을 지워요.
  cartList.innerHTML = "";

  // 장바구니에 있는 티켓 개수를 계산해요.
  const count = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  // 티켓의 전체 가격을 계산해요.
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // 개수와 총가격을 화면에 보여줘요.
  cartCount.textContent = count + "개";

  totalPrice.textContent = formatPrice(total);

  // 장바구니가 비어 있다면
  if (cart.length === 0) {

    cartList.innerHTML = `
      <p class="cart-empty">
        아직 담은 티켓이 없어요.
      </p>
    `;

  } else {

    // 장바구니 상품을 하나씩 보여줘요.
    cart.forEach(item => {

      const cartItem = document.createElement("div");

      cartItem.className = "cart-item";

      cartItem.innerHTML = `
        <div>
          <h4>${item.name}</h4>

          <p>
            ${formatPrice(item.price)} × ${item.quantity}
          </p>

          <p>
            합계: ${formatPrice(item.price * item.quantity)}
          </p>
        </div>

        <div class="quantity-controls">

          <button
            data-action="minus"
            data-id="${item.id}"
            aria-label="수량 줄이기"
          >
            −
          </button>

          <strong>${item.quantity}</strong>

          <button
            data-action="plus"
            data-id="${item.id}"
            aria-label="수량 늘리기"
          >
            +
          </button>

          <button
            class="remove-button"
            data-action="remove"
            data-id="${item.id}"
          >
            삭제
          </button>

        </div>
      `;

      cartList.appendChild(cartItem);

    });

  }

  // 장바구니가 비어 있다면 구매 버튼을 잠가요.
  checkoutButton.disabled = cart.length === 0;

}


/* ===================================
   7. 장바구니 수량 바꾸기
=================================== */

function changeQuantity(id, action) {

  // 해당 티켓을 장바구니에서 찾아요.
  const item = cart.find(ticket => ticket.id === id);

  if (!item) return;

  if (action === "plus") {

    // + 버튼을 누르면 1개 추가
    item.quantity++;

  } else if (action === "minus") {

    // - 버튼을 누르면 1개 감소
    item.quantity--;

    // 개수가 0개가 되면 목록에서 제거해요.
    if (item.quantity <= 0) {

      cart = cart.filter(ticket => ticket.id !== id);

    }

  } else if (action === "remove") {

    // 삭제 버튼을 누르면 상품을 없애요.
    cart = cart.filter(ticket => ticket.id !== id);

  }

  // 바뀐 내용을 다시 보여줘요.
  updateCart();

}


/* ===================================
   8. 티켓 종류 버튼 기능
=================================== */

// 종류 버튼을 모두 가져와요.
const categoryButtons =
  document.querySelectorAll(".category-btn");

// 버튼을 하나씩 확인해요.
categoryButtons.forEach(button => {

  button.addEventListener("click", () => {

    // 선택한 종류를 기억해요.
    selectedCategory = button.dataset.category;

    // 모든 버튼에서 active 표시를 지워요.
    categoryButtons.forEach(btn => {
      btn.classList.remove("active");
    });

    // 지금 누른 버튼만 색칠해요.
    button.classList.add("active");

    // 선택한 종류의 티켓만 보여줘요.
    showTickets();

  });

});


/* ===================================
   9. 검색 기능
=================================== */

// 검색창에 글자를 입력할 때마다 실행해요.
searchInput.addEventListener("input", () => {

  showTickets();

});


/* ===================================
   10. 티켓 담기 버튼 기능
=================================== */

// 티켓 목록에서 버튼을 누르면 실행해요.
ticketList.addEventListener("click", event => {

  // 누른 곳이 담기 버튼인지 확인해요.
  const button = event.target.closest(".add-button");

  if (!button) return;

  // 버튼에 적힌 티켓 번호를 가져와요.
  const id = Number(button.dataset.id);

  // 장바구니에 티켓을 담아요.
  addToCart(id);

  // 버튼 글자를 잠깐 바꿔줘요.
  button.textContent = "✓ 담았어요!";

  setTimeout(() => {

    button.textContent = "+ 담기";

  }, 800);

});


/* ===================================
   11. 장바구니 버튼 기능
=================================== */

// 장바구니 안의 버튼을 눌렀을 때 실행해요.
cartList.addEventListener("click", event => {

  const button = event.target.closest("button");

  if (!button) return;

  const id = Number(button.dataset.id);

  const action = button.dataset.action;

  // 수량 변경 또는 삭제 기능 실행
  changeQuantity(id, action);

});


/* ===================================
   12. 구매하기 버튼 기능
=================================== */

checkoutButton.addEventListener("click", () => {

  // 장바구니가 비어 있다면 아무것도 하지 않아요.
  if (cart.length === 0) return;

  // 전체 가격을 다시 계산해요.
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // 연습용 구매 안내창을 보여줘요.
  alert(
    "🎉 구매 연습이 완료되었어요!\n\n" +
    "총 금액: " + formatPrice(total) +
    "\n\n실제 결제는 진행되지 않았어요."
  );

  // 구매 연습이 끝나면 장바구니를 비워요.
  cart = [];

  updateCart();

});


/* ===================================
   13. 처음 웹사이트를 열었을 때 실행
=================================== */

// 처음에는 모든 티켓을 보여줘요.
showTickets();

// 처음 장바구니는 비어 있어요.
updateCart();
