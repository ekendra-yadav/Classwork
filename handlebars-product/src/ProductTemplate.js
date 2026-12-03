import Handlebars from "handlebars";

// Register custom currency helper
Handlebars.registerHelper("formatCurrency", function (price) {
  return "$" + Number(price).toFixed(2);
});

// Create Handlebars template
const productTemplate = Handlebars.compile(`
  <div class="product-card">

    <div class="image-container">
      <img src="{{thumbnail}}" alt="{{title}}" />
    </div>

    <h2>{{title}}</h2>

    <p class="description">{{description}}</p>

    <div class="price">
      {{formatCurrency price}}
    </div>

    <p class="discount">
      Discount: {{discountPercentage}}%
    </p>

    <div class="tags">
      {{#each tags}}
        <span class="tag {{#if @first}}first-tag{{/if}}">
          {{this}}
        </span>
      {{/each}}
    </div>

  </div>
`);

export default productTemplate;