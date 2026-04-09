document.addEventListener('DOMContentLoaded', function() {
    const produtosLink = document.querySelector('#menu > li:nth-child(2) > a');
    const submenu = document.getElementById('submenu');
    submenu.style.display = 'none';

    produtosLink.addEventListener('click', function(e) {
        e.preventDefault();
        submenu.style.display = submenu.style.display === 'block' ? 'none' : 'block';
    });

    document.addEventListener('click', function(e) {
        if (!produtosLink.contains(e.target) && !submenu.contains(e.target)) {
            submenu.style.display = 'none';
        }
    });
});


document.addEventListener('DOMContentLoaded', function () {
      
      const addButtons = [
        {btn: 'button-hover-background-1', title: 'bolo', price: 'R$29,99', img: 'bolo.jpg'},
        {btn: 'button-hover-background-2', title: 'Palha italiana', price: 'R$8,99', img: 'palha.jpg'},
        {btn: 'button-hover-background-3', title: 'brigadeiro', price: 'R$4,99', img: 'brigadeiro.jpg'},
        {btn: 'button-hover-background-4', title: 'marujinho', price: 'R$2,99', img: 'marujinho-480X230.png'},
        {btn: 'button-hover-background-5', title: 'bolo + brigadeiro', price: 'R$64,99', img: 'combo1.jpg'}
      ];

      function parsePrice(str) {
        return parseFloat(str.replace('R$', '').replace(',', '.'));
      }

      function formatPrice(num) {
        return 'R$' + num.toFixed(2).replace('.', ',');
      }

      function updateTotal() {
        let total = 0;
        const rows = document.querySelectorAll('#carrinho-tabela tbody tr');
        rows.forEach(row => {
          const price = parsePrice(row.querySelector('span[id^="carrinho-produto-preco"]').textContent);
          const qty = parseInt(row.querySelector('input[type="number"]').value, 10) || 0;
          total += price * qty;
        });
        document.querySelector('#carrinho-total-container span').textContent = formatPrice(total);
      }

      function removeRow(e) {
        const row = e.target.closest('tr');
        row.parentNode.removeChild(row);
        updateTotal();
      }

      function addToCart(item) {
        
        const titles = Array.from(document.querySelectorAll('#carrinho-tabela tbody strong')).map(s => s.textContent.trim().toLowerCase());
        if (titles.includes(item.title.toLowerCase())) {
          
          const idx = titles.indexOf(item.title.toLowerCase()) + 1;
          const input = document.getElementById(`produto-qtd-input-${idx}`);
          input.value = parseInt(input.value, 10) + 1;
          updateTotal();
          return;
        }
        
        const tbody = document.querySelector('#carrinho-tabela tbody');
        const rowCount = tbody.children.length + 1;
        const tr = document.createElement('tr');
        tr.id = `carrinho-produto-${rowCount}`;
        tr.innerHTML = `
          <td id="produto-identificador-${rowCount}">
            <img src="${item.img}" alt="${item.title}" id="carrinho-produto-imagem-${rowCount}">
            <strong id="carrinho-produto-titulo-${rowCount}">${item.title}</strong>
          </td>
          <td>
            <span id="carrinho-produto-preco-${rowCount}">${item.price}</span>
          </td>
          <td>
            <input type="number" value="1" min="0" id="produto-qtd-input-${rowCount}">
            <button type="button" id="botao-remover-produto-${rowCount}">Remover</button>
          </td>
        `;
        tbody.appendChild(tr);
        tr.querySelector('input[type="number"]').addEventListener('change', updateTotal);
        tr.querySelector('button').addEventListener('click', removeRow);
        updateTotal();
      }

      
      addButtons.forEach((item, idx) => {
        const btn = document.getElementById(item.btn);
        if (btn) {
          btn.addEventListener('click', () => addToCart(item));
        }
      });

      
      document.querySelectorAll('#carrinho-tabela tbody tr').forEach((tr, idx) => {
        tr.querySelector('input[type="number"]').addEventListener('change', updateTotal);
        tr.querySelector('button').addEventListener('click', removeRow);
      });

      
      document.getElementById('botao-comprar').addEventListener('click', function () {
        if (parsePrice(document.querySelector('#carrinho-total-container span').textContent) === 0) {
          alert('Adicione produtos ao carrinho antes de finalizar a compra!');
          return;
        }
        alert('Compra finalizada! Obrigado pela preferência.');
    
        document.querySelector('#carrinho-tabela tbody').innerHTML = '';
        updateTotal();
      });

      
      updateTotal();
    });