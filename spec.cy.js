describe('start', () => {
  it('passes', () => {
    cy.visit('https://hackthefuture.bignited.be')
    cy.clock()
    cy.contains('Start').click()
    
    cy.tick(22000)
    cy.clock().invoke('restore')
    })
})

describe('char-select', () => {
  it('passes', () => {
    cy.window().then(win => {

  win.localStorage.setItem('uselessTokenIGuess', 'c4R+dnuFeoByhqBygY55i3uGhW+HhX9+cYWGcX4=');

});

cy.visit('https://hackthefuture.bignited.be/char-select',  { failOnStatusCode: false });
    cy.get('.char.left-bottom.male').click()
    cy.contains('button', 'Yes').click()
    cy.get('input[placeholder="Enter your name"]').type('DipShit')
    cy.get('input[placeholder="Enter your age"]').type('69')
    cy.get('select.form-control').select('Belgium')
    cy.contains('Start Game').click()
    
  })
})


describe('office', () => {
  it('passes', () => {
    cy.window().then(win => {

  win.localStorage.setItem('player', '1');
  win.localStorage.setItem('playerName', 'John');
  win.localStorage.setItem('playerAge', '23');
  win.localStorage.setItem('playerCountry', 'Belgium');
  win.localStorage.setItem('uselessTokenIGuess', 'c4R+dnuFeoByhqBygY55i3uGhW+HhX9+cYWGcX4=');
});

cy.visit('https://hackthefuture.bignited.be/office',  { failOnStatusCode: false });
   cy.get('.letters').click()
    cy.get('.close').click()
    
  
    cy.get('#crystal',{timeout:10000}).should('be.visible').click()
    
    cy.get('#image-crystal').click()

    
  })
})
describe('docking-space', () => {
   it('passes', () => {
    
cy.window().then(win => {
  win.localStorage.setItem('player', '1');
  win.localStorage.setItem('playerName', 'John');
  win.localStorage.setItem('playerAge', '23');
  win.localStorage.setItem('playerCountry', 'Belgium');
  win.localStorage.setItem('uselessTokenIGuess', 'c4R+dnuFeoByhqBygY55i3uGhW+HhX9+cYWGcX4=');
  win.localStorage.setItem('crystal', 'true');
});

cy.visit('https://hackthefuture.bignited.be/docking-bay',  { failOnStatusCode: false });
cy.get('#randomValuesScreen', { timeout: 10000 }).should('be.visible')
    
// Process switches
for (let i = 0; i < 5; i++) {
  cy.get('#randomValuesScreen > div').eq(i).invoke('text').then((value) => {
    const trimmedValue = value.trim()
    
    if (trimmedValue === '1') {
      cy.log(`Switch ${i}: clicking once (value is 1)`)
      cy.get(`#switch-${i}`).click()
    } else if (trimmedValue === '0') {
      cy.log(`Switch ${i}: clicking twice (value is 0)`)
      cy.get(`#switch-${i}`).click().click()
    }
  })
}
    cy.contains('DROP').click()
    cy.get('#submarine').click()
})
 })

 
 describe('submarine', () => {
   it('passes', () => {
    
cy.window().then(win => {
  win.localStorage.setItem('player', '1');
  win.localStorage.setItem('playerName', 'John');
  win.localStorage.setItem('playerAge', '23');
  win.localStorage.setItem('playerCountry', 'Belgium');
  win.localStorage.setItem('uselessTokenIGuess', 'c4R+dnuFeoByhqBygY55i3uGhW+HhX9+cYWGcX4=');
  win.localStorage.setItem('crystal', 'true');
  win.localStorage.setItem('submarine', 'pca7sb65rQ==');
 
});

cy.visit('https://hackthefuture.bignited.be/submarine',  { failOnStatusCode: false });



cy.get('.arrow').should('exist')

    for (let i = 0; i < 10; i++) {
      cy.get('.arrow').should('exist').then($el => {
        let src = $el.attr('src')
        const lastPart = src.split('/').pop();
        cy.log(lastPart)
        switch(lastPart){
          case "up.png":
            cy.log("up")
            cy.press(Cypress.Keyboard.Keys.UP)
          break;
          case "down.png":
            cy.log("down")
          cy.press(Cypress.Keyboard.Keys.DOWN)
          break;
          case "left.png":
            cy.log("left")
            cy.press(Cypress.Keyboard.Keys.LEFT)
            break;
          case "right.png":

            cy.log("right")
            cy.press(Cypress.Keyboard.Keys.RIGHT)
          break;
          default: 

        }
        cy.wait(500)
  })
  }

})
 })

  describe('choose4', () => {
   it('passes', () => {
    
cy.window().then(win => {
  win.localStorage.setItem('player', '1');
  win.localStorage.setItem('playerName', 'John');
  win.localStorage.setItem('playerAge', '23');
  win.localStorage.setItem('playerCountry', 'Belgium');
  win.localStorage.setItem('uselessTokenIGuess', 'c4R+dnuFeoByhqBygY55i3uGhW+HhX9+cYWGcX4=');
  win.localStorage.setItem('crystal', 'true');
  win.localStorage.setItem('submarine', 'pca7sb65rQ==');
  win.localStorage.setItem('crashedSubmarine', 'pMattLa5rQ==');
});

cy.visit('https://hackthefuture.bignited.be/crash',  { failOnStatusCode: false });

cy.get('.square').dblclick()
for (let i = 0; i < 4; i++) {
  cy.get(`#square-${i}`)
    .trigger('mouseover', { force: true })
    .wait(100) // give time for class update
    .then($el => {
      if ($el.hasClass('active')) {
        cy.wrap($el).dblclick({ force: true })  // force true just in case
      }
    })
}


})
 })

describe('scribble', () => {
   it('passes', () => {
    
cy.window().then(win => {
  win.localStorage.setItem('player', '1');
  win.localStorage.setItem('playerName', 'John');
  win.localStorage.setItem('playerAge', '23');
  win.localStorage.setItem('playerCountry', 'Belgium');
  win.localStorage.setItem('uselessTokenIGuess', 'c4R+dnuFeoByhqBygY55i3uGhW+HhX9+cYWGcX4=');
  win.localStorage.setItem('crystal', 'true');
  win.localStorage.setItem('submarine', 'pca7sb65rQ==');
  win.localStorage.setItem('crashedSubmarine', 'pMattLa5rQ==');
  win.localStorage.setItem('escapedCrash', 'psevor65rZaztb+p');
  win.localStorage.setItem('escapedTunnel', 'psevor65rae2wrqmug==');
});

cy.visit('https://hackthefuture.bignited.be/cave',  { failOnStatusCode: false });

const word = "ATLANTIS";
    const dataTransfer = new DataTransfer();
    const counts = {}; // track occurrence index per letter
    // for each letter in the word: pick the Nth target and the Nth source for that letter
    cy.wrap(word.split('')).each((letter) => {
      const l = letter;
      counts[l] = (counts[l] || 0) + 1;
      const occIndex = counts[l] - 1; // 0-based occurrence index
      cy.get(`.target-slot[data-letter="${l}"]`).eq(occIndex).should('exist').then($target => {
        cy.get(`.draggable-cube[data-letter="${l}"]`).eq(occIndex).should('exist').then($source => {
          cy.wrap($source)
            .trigger('dragstart', { dataTransfer, force: true });
          cy.wrap($target)
            .trigger('dragenter', { dataTransfer, force: true })
            .trigger('dragover', { dataTransfer, force: true })
            .trigger('drop', { dataTransfer, force: true });
          cy.wrap($source).trigger('dragend', { dataTransfer, force: true });

          cy.wait(150);
        });
      });
    });
    cy.wait(500)
    cy.get('#crystal').click()
    cy.get('.crystal-outside').click()
    cy.get('.crystal-inside').should('exist').then($el => {
      cy.wrap($el).trigger('mousedown', { button: 0, force: true })
      cy.wait(5000) // hold duration in ms
      cy.wrap($el).trigger('mouseup', { force: true })
    })


})
 })

 describe('boss', () => {
   it('passes', () => {
    
cy.window().then(win => {
  win.localStorage.setItem('player', '1');
  win.localStorage.setItem('playerName', 'John');
  win.localStorage.setItem('playerAge', '23');
  win.localStorage.setItem('playerCountry', 'Belgium');
  win.localStorage.setItem('uselessTokenIGuess', 'c4R+dnuFeoByhqBygY55i3uGhW+HhX9+cYWGcX4=');
  win.localStorage.setItem('crystal', 'true');
  win.localStorage.setItem('submarine', 'pca7sb65rQ==');
  win.localStorage.setItem('crashedSubmarine', 'pMattLa5rQ==');
  win.localStorage.setItem('escapedCrash', 'psevor65rZaztb+p');
  win.localStorage.setItem('escapedTunnel', 'psevor65rae2wrqmug==');
  win.localStorage.setItem('life', '3');
  win.localStorage.setItem('defeatedMonster', 'pbmypq/IrreOw7q0wrm7');
});

cy.visit('https://hackthefuture.bignited.be/boss',  { failOnStatusCode: false });
cy.press(Cypress.Keyboard.Keys.UP); // Start the game


// function dodgeAndSnapCenterShootBoss() {
//   const BUFFER = 35; // Early dodge
//   const CENTER_TOLERANCE = 5; // Must align within 5px to shoot

//   cy.get('.player').then($player => {
//     const pr = $player[0].getBoundingClientRect();
//     const playerCenter = (pr.left + pr.right) / 2;

//     const expandedPlayerRect = {
//       left: pr.left - BUFFER,
//       right: pr.right + BUFFER,
//       top: pr.top - BUFFER,
//       bottom: pr.bottom + BUFFER
//     };

//     cy.get('.boss').then($boss => {
//       if ($boss.length === 0) return;
//       const brBoss = $boss[0].getBoundingClientRect();
//       const bossCenter = (brBoss.left + brBoss.right) / 2;

//       cy.get('.bullet.boss').then($bullets => {
//         let dodged = false;
//         for (let i = 0; i < $bullets.length; i++) {
//           const brBullet = $bullets[i].getBoundingClientRect();
//           const overlap =
//             expandedPlayerRect.left < brBullet.left + brBullet.width &&
//             expandedPlayerRect.right > brBullet.left &&
//             expandedPlayerRect.top < brBullet.top + brBullet.height &&
//             expandedPlayerRect.bottom > brBullet.top;

//           if (overlap) {
//             dodged = true;
//             if (playerCenter < (brBullet.left + brBullet.right) / 2) {
//               cy.press(Cypress.Keyboard.Keys.LEFT);
//             } else {
//               cy.press(Cypress.Keyboard.Keys.RIGHT);
//             }
//             cy.wait(10).then(dodgeAndSnapCenterShootBoss);
//             return;
//           }
//         }

//         // Not dodging, align to boss center precisely
//         if (Math.abs(playerCenter - bossCenter) > CENTER_TOLERANCE) {
//           if (playerCenter < bossCenter) {
//             cy.press(Cypress.Keyboard.Keys.RIGHT);
//           } else if (playerCenter > bossCenter) {
//             cy.press(Cypress.Keyboard.Keys.LEFT);
//           }
//         }
//         cy.press(Cypress.Keyboard.Keys.SPACE);
//         cy.wait(10).then(dodgeAndSnapCenterShootBoss);
//       });
//     });
//   });
// }
// dodgeAndSnapCenterShootBoss();

function dodgeAndSnapCenterShootBoss() {
  // Step 1: Check for "Return Home" button; stop if present
  cy.get('body').then($body => {
    const btn = $body.find('button.btn.btn-primary');
    if (btn.length > 0 && btn.text().includes('Return Home')) {
      // Button detected, stop automation
      return;
    }

    const BUFFER = 35; // Early dodge pixels
    const CENTER_TOLERANCE = 5; // Center alignment precision

    // Step 2: Get player position and size
    cy.get('.player').then($player => {
      const pr = $player[0].getBoundingClientRect();
      const playerCenter = (pr.left + pr.right) / 2;
      const expandedPlayerRect = {
        left: pr.left - BUFFER,
        right: pr.right + BUFFER,
        top: pr.top - BUFFER,
        bottom: pr.bottom + BUFFER
      };

      // Step 3: Get boss position and size
      cy.get('.boss').then($boss => {
        if ($boss.length === 0) return;
        const brBoss = $boss[0].getBoundingClientRect();
        const bossCenter = (brBoss.left + brBoss.right) / 2;

        // Step 4: Check and dodge bullets, then align and shoot
        cy.get('.bullet.boss').then($bullets => {
          let dodged = false;
          for (let i = 0; i < $bullets.length; i++) {
            const brBullet = $bullets[i].getBoundingClientRect();
            const overlap =
              expandedPlayerRect.left < brBullet.left + brBullet.width &&
              expandedPlayerRect.right > brBullet.left &&
              expandedPlayerRect.top < brBullet.top + brBullet.height &&
              expandedPlayerRect.bottom > brBullet.top;

            if (overlap) {
              dodged = true;
              // Dodge horizontally away from bullet
              if (playerCenter < (brBullet.left + brBullet.right) / 2) {
                cy.press(Cypress.Keyboard.Keys.LEFT);
              } else {
                cy.press(Cypress.Keyboard.Keys.RIGHT);
              }
              cy.wait(10).then(dodgeAndSnapCenterShootBoss);
              return;
            }
          }

          // Not dodging, align center and shoot
          if (Math.abs(playerCenter - bossCenter) > CENTER_TOLERANCE) {
            if (playerCenter < bossCenter) {
              cy.press(Cypress.Keyboard.Keys.RIGHT);
            } else if (playerCenter > bossCenter) {
              cy.press(Cypress.Keyboard.Keys.LEFT);
            }
          }
          cy.press(Cypress.Keyboard.Keys.SPACE);
          cy.wait(10).then(dodgeAndSnapCenterShootBoss);
        });
      });
    });
  });
}
dodgeAndSnapCenterShootBoss();







})
 })