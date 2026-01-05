# -*- coding: utf-8 -*-

##############################################################################
#    Copyright (c) 2021 CDS Solutions SRL. (https://cdsegypt.com)
#    Maintainer: Eng.Ramadan Khalil (<ramadan.khalil@cdsegypt.com>)
#    It is forbidden to publish, distribute, sublicense, or sell copies
#    of the Software or modified copies of the Software.
##############################################################################

{
    'name': "POS Optional Products",
    'summary': """
        Add configurable optional products to POS items with an interactive selection popup.
        When selling a product in the Point of Sale, cashiers can easily choose related add-ons or extras.
        Optional products can be added or skipped without affecting the main product flow.
    """,
    'description': """
        This module enhances the Point of Sale experience by allowing optional products to be linked to main products at the product template level.
        For each product, users can define a list of optional products that may be offered during the sale.
        When the cashier clicks on a product card in the POS interface, a customized selection popup window is displayed showing the available optional products.
        The cashier can select one or more optional products to add to the order or skip the selection entirely to proceed with only the main product.
        Selected optional products are automatically added as separate order lines in the POS order.
        This feature is ideal for upselling, add-ons, bundles, and configurable product offerings, while keeping the POS workflow simple and fast.
    """,
    'author': "CDS Solutions SRL",
    'website': "https://www.cdsegypt.com",
    'contributors': [
        'Ramadan Khalil <rkhalil1990@gmail.com>',
        "Moaz Elbahr <info@cds-solutions.co>",
    ],
    'category': 'Point_of_sale',
    'version': '0.1',
    'depends': ['point_of_sale'],
    'data': [
        "views/pos_config_view.xml",
        "views/product_template_view.xml"
    ],
    'assets': {
        'point_of_sale._assets_pos': [
            'cds_pos_optional_products/static/src/**/*',
        ],
    },
    'images': ['static/description/banner.gif'],
    'license': 'OPL-1',
    "pre_init_hook": None,
    "post_init_hook": None,
}