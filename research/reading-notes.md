# Some guiding questions to think about when reading the Maia-2 research paper (https://arxiv.org/abs/2409.20553):
* Besides predicting moves, does the model presented by the research team incorporate a skill sensitive board evaluation that I can compare to Stockfish, ChessMimic or my own player sensitive evaluation?
  * **ANSWER:** 
* What data was used to teach their model such as the time control and elo level of games? Can I access this data and clean it for my purposes?
  * **ANSWER:**
* How did they evaluate the model (what metrics were used)? Is it a method I can adopt in my own evaluation when I present my own model?
  * **ANSWER:**
* What limitations or future work were presented in the conclusion of their paper? Does it align with the project I am setting out to do?
  * **ANSWER:**

GitHub: https://github.com/CSSLab/maia2

Summary of Paper: Maia-2 serves as a 

Difficulties made aware in the inherenent problem we are trying to solve:
* To create a coherent evaluation model that is sensitive to all elo ratings, the spread is significantly large. A 200 elo difference between two players leads to a win loss ratio of 4:1 (Maia-2) and players can be as low as 200 or as high as ~3000. This discrepancy is something I should take note while producing my metrics and eventually my model. Maia-2 attempts to bridge this gap of coherence where previous Maia models focused on specific elo ranges.
* There is a lack of matches that consist of players at vastly different skill levels playing against each other, data balancing must be implemented to counteract this truth on the available datasets

Traits of Maia-2 Model:
* Takes the active players elo, the opponents elo (new approach at the time of the paper), and the chess position encoded as input for the model respectively.
* Elo is not encoded as a number but rather an embedding where the embedding represents a bucket of skill (a range of elo values) for both the active player and the opponent
* Position input encoded as a multi-channel tensor $P_{input} \in \mathbb{R}^{C_{board} \times 8 \times 8}$
* $C_{board}$ represents the number of channels such as the type of chess piece, which color is to move, castling right, en passant, etc.
* They only store the current chess position rather than the six most recent chess positions differing from other models at the time (they believe in the alternative Markov game approach so all they need is the current position to determine the nash equilibrium / best approach)
* They embed the input using a well established ResNet-based backbone architecture for chess position modeling (I will need to refresh myself in convolution networks if I want to understand this a bit deeper, it's also noted in appendix section B)
* They utilize skill aware attention and channel wise patching, my original thoughts are that skill aware attention is simply just typical attention with channel wise patching acting as a flattening of the matrix so it can be multiplied by the learned weight matrix
* They inject the embedded active player and opponent levels into the query head which differs from typical transformer calculations. They justify this decision by saying how this allows the attention mechanism to seelctively search based on the given player elos
* They use ViT's FFN and add & norm components (I am not sure what this means but is related to post versus pre norm somehow) to obtain the output of the transformer block
* There are $K_{Att}$ attention blocks in series and it outputs $P$ which I am assuming is representing the board of the correct move to make.
* I am not sure how the policy head, auxiliary information head, and value head are created, I will need to revisit transformers again as well.

Data: 
* They focus on Rapid (~10-30 minute) games for data
* Maia-2: Trained on Lichess games played between January 2013 and November 2023 minus December 2019 (month used for testing in original Maia paper)
  * ~169M games (9.1B positions)
* $Maia-2_{subset}$: Trained on same dataset as Maia
* Appendix Tables 7, 9, and 10 are important for dataset stats

Evaluation:
* Move prediction accuracy: how well it can predict human moves at varying skill levels
* Move prediction coherence: how aligned its predictions are across skill levels (kinda aligns with "monotonic" position evaluation it seems like)
* "Monotonic" position evaluation: With a given position, a model treats a position "monotonically" if it attributes a higher evaluation for the winning player as the player's elo increases, following general intuition of a stronger player more likely to take advantage of the position. Maia-2 reaches treats 27% of the same positions monotonically compared to Maia treating the same positions only 1% monotonically, a significant improvement.
* Perplexity: Maia-2 attains a perplexity of 4.07 bits compared to Maia's 4.67, improving coherence within the model's own decision making given the position
* Test set statistics are available in Appendix Table 8

Interesting ideas:
* Studying the models and trying to extract human interpretable strategies through linear probing (the sentiment neuron: https://arxiv.org/abs/1704.01444)


# ChessMimic (https://arxiv.org/html/2606.04473)
* How did they serve input (chess position, elo ratings, clock, etc.) to their transformer? Any novel ideas such as the clock time that I should take note of that significantly improves performance?
  * **ANSWER:**
* How much compute and data did training their transformer take? Can I use this imformation to determine what is the smallest version that would fit in Kaggle's free GPUs?
  * **ANSWER:**
* What data was used to teach their model? Can I access this data and clean it for my purposes?
  * **ANSWER:**
* How did they evaluate the model (comparing against Maia-2)? Can I adopt these evaluation approaches to properly compare between my version and theirs?
  * **ANSWER:**
* Is their code or model public, and under what license? What limitations or future work do they list?
  * **ANSWER:**