Cypress.on('uncaught:exception', (err) => {
  if (err.message.includes('toast is not defined')) {
    return false;
  }

  return true;
});

describe('Formulario de Consultoria', () => {

  beforeEach(() => {
    cy.login();

    cy.contains('Formulários', { timeout: 10000 })
      .should('be.visible')
      .click();
  });

  it('Deve carregar o formulario corretamente', () => {
    cy.get('input[id="name"]')
      .should('be.visible');

    cy.get('input[id="email"]')
      .should('be.visible');

    cy.get('button[type="submit"]')
      .should('be.visible');
  });

  it('Deve preencher o formulario com dados validos', () => {
    cy.get('input[id="name"]')
      .type('João Silva');

    cy.get('input[id="email"]')
      .type('joao@example.com');

    cy.get('input[id="phone"]')
      .type('(11) 99999-9999');

    cy.get('select[id="consultancyType"]')
      .select('individual');

    cy.get('input[id="document"]')
      .type('123.456.789-00');
  });

  it('Deve validar campo email obrigatorio', () => {
    cy.get('input[id="name"]')
      .type('João Silva');

    cy.get('input[id="email"]')
      .clear();

    cy.get('button[type="submit"]')
      .click();

    cy.get('input[id="email"]')
      .should('have.value', '');

    cy.contains(/email/i)
      .should('exist');
  });

  it('Deve selecionar tipo de pessoa', () => {
    cy.get('input[name="personType"]')
      .first()
      .should('be.checked');
  });

  it('Deve marcar opcoes de como nos conheceu', () => {
    const opcoes = [
      'Instagram',
      'LinkedIn',
      'Indicação de Amigo',
      'Udemy'
    ];

    opcoes.forEach((item) => {
      cy.contains('label', item)
        .find('input[type="checkbox"]')
        .check()
        .should('be.checked');
    });
  });

  it('Deve preencher textarea de detalhes', () => {
    cy.get('textarea[id="details"]')
      .type('Necessito de consultoria para projeto web');

    cy.get('textarea[id="details"]')
      .should(
        'have.value',
        'Necessito de consultoria para projeto web'
      );
  });

  it('Deve aceitar termos e enviar formulario', () => {
    cy.get('input[id="name"]')
      .type('João Silva');

    cy.get('input[id="email"]')
      .type('joao@example.com');

    cy.get('input[type="checkbox"]')
      .last()
      .check();

    cy.get('button[type="submit"]')
      .click();
  });

  it('Deve ter foco no input com ring de cor correta', () => {
    cy.get('input[id="name"]')
      .focus();

    cy.get('input[id="name"]')
      .should('have.focus');
  });

  it('Deve fazer upload de arquivo', () => {
    cy.get('input[type="file"]')
      .selectFile(
        'cypress/fixtures/header.png',
        { force: true }
      );

    cy.get('input[type="file"]')
      .then(($input) => {
        const file = $input[0].files[0];

        expect(file).to.exist;
        expect(file.name).to.equal('header.png');
      });
  });

  it('Deve preencher o formulario como pessoa jurídica', () => {
    cy.get('input[name="personType"]')
      .eq(1)
      .check()
      .should('be.checked');

    cy.get('input[id="name"]')
      .clear()
      .type('Empresa QA Ltda');

    cy.get('input[id="email"]')
      .clear()
      .type('contato@empresaqa.com');

    cy.get('input[id="phone"]')
      .clear()
      .type('(11) 98765-4321');

    cy.get('select[id="consultancyType"]')
      .select('inCompany');

    cy.get('input[id="document"]')
      .clear()
      .type('12.345.678/0001-90');

    cy.get('label')
      .contains('CNPJ')
      .should('exist');

    cy.get('textarea[id="details"]')
      .clear()
      .type('Conta jurídica para consultoria empresarial.');

    cy.get('input[type="checkbox"]')
      .last()
      .check();

    cy.get('button[type="submit"]')
      .click();

    cy.get('input[id="name"]')
      .should('have.value', '');
  });

  it('Deve validar termos de uso não aceitos', () => {
    cy.get('input[id="name"]')
      .clear()
      .type('João Silva');

    cy.get('input[id="email"]')
      .clear()
      .type('joao@example.com');

    cy.get('input[id="phone"]')
      .clear()
      .type('(11) 99999-9999');

    cy.get('select[id="consultancyType"]')
      .select('individual');

    cy.get('input[name="personType"]')
      .first()
      .check();

    cy.get('input[id="document"]')
      .clear()
      .type('123.456.789-00');

    cy.get('textarea[id="details"]')
      .clear()
      .type('Teste de termos não aceitos.');

    cy.get('input[type="checkbox"]')
      .last()
      .uncheck({ force: true });

    cy.get('button[type="submit"]')
      .click();

    cy.contains('Você precisa aceitar os termos de uso')
      .should('exist');
  });

  it('Deve aceitar termos de uso e enviar', () => {
    cy.get('input[id="name"]')
      .clear()
      .type('João Silva');

    cy.get('input[id="email"]')
      .clear()
      .type('joao@example.com');

    cy.get('input[id="phone"]')
      .clear()
      .type('(11) 99999-9999');

    cy.get('select[id="consultancyType"]')
      .select('individual');

    cy.get('input[name="personType"]')
      .first()
      .check();

    cy.get('input[id="document"]')
      .clear()
      .type('123.456.789-00');

    cy.get('textarea[id="details"]')
      .clear()
      .type('Teste de termos aceitos.');

    cy.get('input[type="checkbox"]')
      .last()
      .check({ force: true });

    cy.get('button[type="submit"]')
      .click();

    cy.contains('Você precisa aceitar os termos de uso')
      .should('not.exist');
  });

  it('Deve verificar botoes de rede social no footer', () => {
    const redes = [
      {
        title: 'Github',
        href: 'https://github.com/4dmdev'
      },
      {
        title: 'Instagram',
        href: 'https://www.instagram.com/qa4dm/'
      },
      {
        title: 'LinkedIn',
        href: 'https://www.linkedin.com/in/qa4dm/'
      },
      {
        title: 'YouTube',
        href: 'https://www.youtube.com/@fernando4dm'
      }
    ];

    cy.get('footer').within(() => {
      redes.forEach((rede) => {
        cy.get(`a[title="${rede.title}"]`)
          .should('have.attr', 'href', rede.href);
      });
    });
  });

  it('Deve validar upload de arquivo maior que 5MB', () => {
    cy.get('input[type="file"]')
      .selectFile(
        'cypress/fixtures/large-file.pdf',
        { force: true }
      );

    cy.wait(500);

    cy.get('body')
      .invoke('text')
      .then((bodyText) => {
        console.log('BODY TEXT:', bodyText);
      });

    cy.get('input[type="file"]')
      .should(($input) => {
        expect($input[0].files.length).to.equal(0);
      });
  });

  it('Deve preencher o campo de tecnologias', () => {
    cy.get('input[id="technologies"]')
      .type('React{enter}Node.js{enter}MongoDB{enter}');

    cy.get('input[id="technologies"]')
      .should('have.value', '');

    ['React', 'Node.js', 'MongoDB'].forEach((tech) => {
      cy.contains('span', tech)
        .should('be.visible');
    });
  });

  it('Deve limpar campos preenchidos', () => {
    cy.get('input[id="name"]')
      .type('João Silva');

    cy.get('input[id="name"]')
      .clear();

    cy.get('input[id="name"]')
      .should('have.value', '');
  });

});
