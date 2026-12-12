export const Gunner = {
  "alias": "Gunner",
  "name": "Gunner",
  "title": "",
  "roles": [],
  "icon": "./assets/champions/Unknown.png",
  "model": {
    "archetype": "gun",
    "palette": [
      "#006cfa",
      "#ae4751",
      "#71aaf9"
    ],
    "height": 180,
    "radius": 65,
    "icon": "./assets/champions/Unknown.png",
    "showWeapon": true,
    "partsTransform": {
      "root": {
        "position": [
          0,
          0,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true
      },
      "body": {
        "position": [
          0,
          0,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true
      },
      "torso": {
        "position": [
          0,
          80,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true
      },
      "head": {
        "position": [
          0,
          148,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true
      },
      "armL": {
        "position": [
          -30,
          140,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true
      },
      "armR": {
        "position": [
          30,
          140,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true
      },
      "legL": {
        "position": [
          -18,
          84,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true
      },
      "legR": {
        "position": [
          18,
          84,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true
      },
      "weapon": {
        "position": [
          30,
          90,
          0
        ],
        "rotation": [
          -0.25,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true
      }
    }
  },
  "stats": {
    "health": 600,
    "healthRegen": 4,
    "armor": 30,
    "magicResistance": 30,
    "attackDamage": 60,
    "attackRange": 550,
    "attackSpeed": 2.5,
    "attackCastTime": 0.3,
    "attackPeriod": 0.625,
    "movementSpeed": 325,
    "visionRange": 550,
    "isMelee": false,
    "projectileSpeed": 1400
  },
  "spells": [
    {
      "slot": "Q",
      "name": "Disparo Preciso",
      "shape": "linear",
      "castTime": 0.2,
      "speed": 2200,
      "range": 900,
      "targeting": "Direction",
      "projectile": true,
      "damageType": "PHYSICAL_DAMAGE",
      "damage": 80,
      "width": 70,
      "length": 900,
      "radius": 0,
      "cooldown": 3,
      "cost": 0
    },
    {
      "slot": "W",
      "name": "Adrenalina",
      "shape": "self",
      "castTime": 0.25,
      "speed": null,
      "range": 0,
      "targeting": "Self",
      "projectile": false,
      "damageType": null,
      "damage": 0,
      "width": 0,
      "length": 0,
      "radius": 0,
      "cooldown": 10,
      "cost": 0
    },
    {
      "slot": "E",
      "name": "Rajada Tripla",
      "shape": "cone",
      "castTime": 0.2,
      "speed": 1800,
      "range": 700,
      "targeting": "Direction",
      "projectile": true,
      "damageType": "PHYSICAL_DAMAGE",
      "damage": 55,
      "width": 110,
      "length": 700,
      "radius": 0,
      "cooldown": 7,
      "cost": 0
    },
    {
      "slot": "R",
      "name": "Chuvarada de Aço",
      "shape": "circle",
      "castTime": 0.4,
      "speed": 0,
      "range": 850,
      "targeting": "Location",
      "projectile": false,
      "damageType": "PHYSICAL_DAMAGE",
      "damage": 120,
      "width": 0,
      "length": 0,
      "radius": 220,
      "cooldown": 35,
      "cost": 0
    }
  ],
  "modelData": {
    "parts": {
      "body": {
        "name": "body",
        "position": [
          0,
          0,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              1,
              0
            ],
            "rotation": [
              -1.5707963267948966,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "CircleGeometry",
              "parameters": {
                "radius": 40,
                "segments": 32
              }
            },
            "material": {
              "type": "MeshBasicMaterial",
              "color": "#1a2330",
              "emissive": null,
              "emissiveIntensity": 0,
              "metalness": 0,
              "roughness": 1,
              "transparent": true,
              "opacity": 0.6
            }
          },
          {
            "name": "",
            "position": [
              0,
              1,
              22
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 8,
                "height": 6,
                "depth": 40
              }
            },
            "material": {
              "type": "MeshBasicMaterial",
              "color": "#4ea1ff",
              "emissive": null,
              "emissiveIntensity": 0,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "torso",
            "position": [
              0,
              80,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [
              {
                "name": "",
                "position": [
                  0,
                  4,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 40,
                    "height": 22,
                    "depth": 26
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#9fc1fa",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  38,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 46,
                    "height": 50,
                    "depth": 28
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#006cfa",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  60,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 58,
                    "height": 11,
                    "depth": 26
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#ae4751",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  16,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 42,
                    "height": 10,
                    "depth": 28
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#ae4751",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "head",
                "position": [
                  0,
                  148,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [
                  {
                    "name": "",
                    "position": [
                      0,
                      2,
                      0
                    ],
                    "rotation": [
                      0,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [],
                    "geometry": {
                      "type": "BoxGeometry",
                      "parameters": {
                        "width": 12,
                        "height": 6,
                        "depth": 12
                      }
                    },
                    "material": {
                      "type": "MeshLambertMaterial",
                      "color": "#e8c39a",
                      "emissive": "#000000",
                      "emissiveIntensity": 1,
                      "metalness": 0,
                      "roughness": 1,
                      "transparent": false,
                      "opacity": 1
                    }
                  },
                  {
                    "name": "",
                    "position": [
                      0,
                      18,
                      0
                    ],
                    "rotation": [
                      0,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [],
                    "geometry": {
                      "type": "BoxGeometry",
                      "parameters": {
                        "width": 25,
                        "height": 22,
                        "depth": 23
                      }
                    },
                    "material": {
                      "type": "MeshLambertMaterial",
                      "color": "#e8c39a",
                      "emissive": "#000000",
                      "emissiveIntensity": 1,
                      "metalness": 0,
                      "roughness": 1,
                      "transparent": false,
                      "opacity": 1
                    }
                  },
                  {
                    "name": "",
                    "position": [
                      0,
                      27,
                      0
                    ],
                    "rotation": [
                      0,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [],
                    "geometry": {
                      "type": "BoxGeometry",
                      "parameters": {
                        "width": 27,
                        "height": 8,
                        "depth": 25
                      }
                    },
                    "material": {
                      "type": "MeshLambertMaterial",
                      "color": "#ae4751",
                      "emissive": "#000000",
                      "emissiveIntensity": 1,
                      "metalness": 0,
                      "roughness": 1,
                      "transparent": false,
                      "opacity": 1
                    }
                  }
                ]
              },
              {
                "name": "armL",
                "position": [
                  -30,
                  140,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [
                  {
                    "name": "",
                    "position": [
                      0,
                      -16,
                      0
                    ],
                    "rotation": [
                      0,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [],
                    "geometry": {
                      "type": "BoxGeometry",
                      "parameters": {
                        "width": 14,
                        "height": 32,
                        "depth": 16
                      }
                    },
                    "material": {
                      "type": "MeshLambertMaterial",
                      "color": "#006cfa",
                      "emissive": "#000000",
                      "emissiveIntensity": 1,
                      "metalness": 0,
                      "roughness": 1,
                      "transparent": false,
                      "opacity": 1
                    }
                  },
                  {
                    "name": "",
                    "position": [
                      0,
                      -44,
                      0
                    ],
                    "rotation": [
                      0,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [],
                    "geometry": {
                      "type": "BoxGeometry",
                      "parameters": {
                        "width": 12,
                        "height": 30,
                        "depth": 14
                      }
                    },
                    "material": {
                      "type": "MeshLambertMaterial",
                      "color": "#e8c39a",
                      "emissive": "#000000",
                      "emissiveIntensity": 1,
                      "metalness": 0,
                      "roughness": 1,
                      "transparent": false,
                      "opacity": 1
                    }
                  }
                ]
              },
              {
                "name": "armR",
                "position": [
                  30,
                  140,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [
                  {
                    "name": "",
                    "position": [
                      0,
                      -16,
                      0
                    ],
                    "rotation": [
                      0,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [],
                    "geometry": {
                      "type": "BoxGeometry",
                      "parameters": {
                        "width": 14,
                        "height": 32,
                        "depth": 16
                      }
                    },
                    "material": {
                      "type": "MeshLambertMaterial",
                      "color": "#006cfa",
                      "emissive": "#000000",
                      "emissiveIntensity": 1,
                      "metalness": 0,
                      "roughness": 1,
                      "transparent": false,
                      "opacity": 1
                    }
                  },
                  {
                    "name": "",
                    "position": [
                      0,
                      -44,
                      0
                    ],
                    "rotation": [
                      0,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [],
                    "geometry": {
                      "type": "BoxGeometry",
                      "parameters": {
                        "width": 12,
                        "height": 30,
                        "depth": 14
                      }
                    },
                    "material": {
                      "type": "MeshLambertMaterial",
                      "color": "#e8c39a",
                      "emissive": "#000000",
                      "emissiveIntensity": 1,
                      "metalness": 0,
                      "roughness": 1,
                      "transparent": false,
                      "opacity": 1
                    }
                  },
                  {
                    "name": "weapon",
                    "position": [
                      30,
                      90,
                      0
                    ],
                    "rotation": [
                      -0.25,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [
                      {
                        "name": "",
                        "position": [
                          0,
                          0,
                          0
                        ],
                        "rotation": [
                          0,
                          0,
                          0
                        ],
                        "scale": [
                          1,
                          1,
                          1
                        ],
                        "visible": true,
                        "children": [],
                        "geometry": {
                          "type": "BoxGeometry",
                          "parameters": {
                            "width": 9,
                            "height": 9,
                            "depth": 58
                          }
                        },
                        "material": {
                          "type": "MeshLambertMaterial",
                          "color": "#c9d2dd",
                          "emissive": "#000000",
                          "emissiveIntensity": 1,
                          "metalness": 0,
                          "roughness": 1,
                          "transparent": false,
                          "opacity": 1
                        }
                      },
                      {
                        "name": "",
                        "position": [
                          0,
                          -10,
                          -8
                        ],
                        "rotation": [
                          0,
                          0,
                          0
                        ],
                        "scale": [
                          1,
                          1,
                          1
                        ],
                        "visible": true,
                        "children": [],
                        "geometry": {
                          "type": "BoxGeometry",
                          "parameters": {
                            "width": 10,
                            "height": 16,
                            "depth": 12
                          }
                        },
                        "material": {
                          "type": "MeshLambertMaterial",
                          "color": "#9fc1fa",
                          "emissive": "#000000",
                          "emissiveIntensity": 1,
                          "metalness": 0,
                          "roughness": 1,
                          "transparent": false,
                          "opacity": 1
                        }
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            "name": "legL",
            "position": [
              -18,
              84,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [
              {
                "name": "",
                "position": [
                  0,
                  -21,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 22,
                    "height": 42,
                    "depth": 24
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#9fc1fa",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  -58,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 19,
                    "height": 40,
                    "depth": 21
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#9fc1fa",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  -74,
                  4
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 22,
                    "height": 12,
                    "depth": 32
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#ae4751",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              }
            ]
          },
          {
            "name": "legR",
            "position": [
              18,
              84,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [
              {
                "name": "",
                "position": [
                  0,
                  -21,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 22,
                    "height": 42,
                    "depth": 24
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#9fc1fa",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  -58,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 19,
                    "height": 40,
                    "depth": 21
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#9fc1fa",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  -74,
                  4
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 22,
                    "height": 12,
                    "depth": 32
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#ae4751",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              }
            ]
          }
        ]
      },
      "torso": {
        "name": "torso",
        "position": [
          0,
          80,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              4,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 40,
                "height": 22,
                "depth": 26
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#9fc1fa",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              38,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 46,
                "height": 50,
                "depth": 28
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#006cfa",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              60,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 58,
                "height": 11,
                "depth": 26
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#ae4751",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              16,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 42,
                "height": 10,
                "depth": 28
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#ae4751",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "head",
            "position": [
              0,
              148,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [
              {
                "name": "",
                "position": [
                  0,
                  2,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 12,
                    "height": 6,
                    "depth": 12
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#e8c39a",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  18,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 25,
                    "height": 22,
                    "depth": 23
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#e8c39a",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  27,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 27,
                    "height": 8,
                    "depth": 25
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#ae4751",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              }
            ]
          },
          {
            "name": "armL",
            "position": [
              -30,
              140,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [
              {
                "name": "",
                "position": [
                  0,
                  -16,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 14,
                    "height": 32,
                    "depth": 16
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#006cfa",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  -44,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 12,
                    "height": 30,
                    "depth": 14
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#e8c39a",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              }
            ]
          },
          {
            "name": "armR",
            "position": [
              30,
              140,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [
              {
                "name": "",
                "position": [
                  0,
                  -16,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 14,
                    "height": 32,
                    "depth": 16
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#006cfa",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  -44,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 12,
                    "height": 30,
                    "depth": 14
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#e8c39a",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "weapon",
                "position": [
                  30,
                  90,
                  0
                ],
                "rotation": [
                  -0.25,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [
                  {
                    "name": "",
                    "position": [
                      0,
                      0,
                      0
                    ],
                    "rotation": [
                      0,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [],
                    "geometry": {
                      "type": "BoxGeometry",
                      "parameters": {
                        "width": 9,
                        "height": 9,
                        "depth": 58
                      }
                    },
                    "material": {
                      "type": "MeshLambertMaterial",
                      "color": "#c9d2dd",
                      "emissive": "#000000",
                      "emissiveIntensity": 1,
                      "metalness": 0,
                      "roughness": 1,
                      "transparent": false,
                      "opacity": 1
                    }
                  },
                  {
                    "name": "",
                    "position": [
                      0,
                      -10,
                      -8
                    ],
                    "rotation": [
                      0,
                      0,
                      0
                    ],
                    "scale": [
                      1,
                      1,
                      1
                    ],
                    "visible": true,
                    "children": [],
                    "geometry": {
                      "type": "BoxGeometry",
                      "parameters": {
                        "width": 10,
                        "height": 16,
                        "depth": 12
                      }
                    },
                    "material": {
                      "type": "MeshLambertMaterial",
                      "color": "#9fc1fa",
                      "emissive": "#000000",
                      "emissiveIntensity": 1,
                      "metalness": 0,
                      "roughness": 1,
                      "transparent": false,
                      "opacity": 1
                    }
                  }
                ]
              }
            ]
          }
        ]
      },
      "head": {
        "name": "head",
        "position": [
          0,
          148,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              2,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 12,
                "height": 6,
                "depth": 12
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e8c39a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              18,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 25,
                "height": 22,
                "depth": 23
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e8c39a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              27,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 27,
                "height": 8,
                "depth": 25
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#ae4751",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          }
        ]
      },
      "armL": {
        "name": "armL",
        "position": [
          -30,
          140,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              -16,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 14,
                "height": 32,
                "depth": 16
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#006cfa",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              -44,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 12,
                "height": 30,
                "depth": 14
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e8c39a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          }
        ]
      },
      "armR": {
        "name": "armR",
        "position": [
          30,
          140,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              -16,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 14,
                "height": 32,
                "depth": 16
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#006cfa",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              -44,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 12,
                "height": 30,
                "depth": 14
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#e8c39a",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "weapon",
            "position": [
              30,
              90,
              0
            ],
            "rotation": [
              -0.25,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [
              {
                "name": "",
                "position": [
                  0,
                  0,
                  0
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 9,
                    "height": 9,
                    "depth": 58
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#c9d2dd",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              },
              {
                "name": "",
                "position": [
                  0,
                  -10,
                  -8
                ],
                "rotation": [
                  0,
                  0,
                  0
                ],
                "scale": [
                  1,
                  1,
                  1
                ],
                "visible": true,
                "children": [],
                "geometry": {
                  "type": "BoxGeometry",
                  "parameters": {
                    "width": 10,
                    "height": 16,
                    "depth": 12
                  }
                },
                "material": {
                  "type": "MeshLambertMaterial",
                  "color": "#9fc1fa",
                  "emissive": "#000000",
                  "emissiveIntensity": 1,
                  "metalness": 0,
                  "roughness": 1,
                  "transparent": false,
                  "opacity": 1
                }
              }
            ]
          }
        ]
      },
      "legL": {
        "name": "legL",
        "position": [
          -18,
          84,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              -21,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 22,
                "height": 42,
                "depth": 24
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#9fc1fa",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              -58,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 19,
                "height": 40,
                "depth": 21
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#9fc1fa",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              -74,
              4
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 22,
                "height": 12,
                "depth": 32
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#ae4751",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          }
        ]
      },
      "legR": {
        "name": "legR",
        "position": [
          18,
          84,
          0
        ],
        "rotation": [
          0,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              -21,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 22,
                "height": 42,
                "depth": 24
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#9fc1fa",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              -58,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 19,
                "height": 40,
                "depth": 21
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#9fc1fa",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              -74,
              4
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 22,
                "height": 12,
                "depth": 32
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#ae4751",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          }
        ]
      },
      "weapon": {
        "name": "weapon",
        "position": [
          30,
          90,
          0
        ],
        "rotation": [
          -0.25,
          0,
          0
        ],
        "scale": [
          1,
          1,
          1
        ],
        "visible": true,
        "children": [
          {
            "name": "",
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 9,
                "height": 9,
                "depth": 58
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#c9d2dd",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          },
          {
            "name": "",
            "position": [
              0,
              -10,
              -8
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ],
            "visible": true,
            "children": [],
            "geometry": {
              "type": "BoxGeometry",
              "parameters": {
                "width": 10,
                "height": 16,
                "depth": 12
              }
            },
            "material": {
              "type": "MeshLambertMaterial",
              "color": "#9fc1fa",
              "emissive": "#000000",
              "emissiveIntensity": 1,
              "metalness": 0,
              "roughness": 1,
              "transparent": false,
              "opacity": 1
            }
          }
        ]
      }
    },
    "root": {
      "name": "root",
      "position": [
        0,
        0,
        0
      ],
      "rotation": [
        0,
        0,
        0
      ],
      "scale": [
        1,
        1,
        1
      ],
      "visible": true,
      "children": [
        {
          "name": "body",
          "position": [
            0,
            0,
            0
          ],
          "rotation": [
            0,
            0,
            0
          ],
          "scale": [
            1,
            1,
            1
          ],
          "visible": true,
          "children": [
            {
              "name": "",
              "position": [
                0,
                1,
                0
              ],
              "rotation": [
                -1.5707963267948966,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "CircleGeometry",
                "parameters": {
                  "radius": 40,
                  "segments": 32
                }
              },
              "material": {
                "type": "MeshBasicMaterial",
                "color": "#1a2330",
                "emissive": null,
                "emissiveIntensity": 0,
                "metalness": 0,
                "roughness": 1,
                "transparent": true,
                "opacity": 0.6
              }
            },
            {
              "name": "",
              "position": [
                0,
                1,
                22
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [],
              "geometry": {
                "type": "BoxGeometry",
                "parameters": {
                  "width": 8,
                  "height": 6,
                  "depth": 40
                }
              },
              "material": {
                "type": "MeshBasicMaterial",
                "color": "#4ea1ff",
                "emissive": null,
                "emissiveIntensity": 0,
                "metalness": 0,
                "roughness": 1,
                "transparent": false,
                "opacity": 1
              }
            },
            {
              "name": "torso",
              "position": [
                0,
                80,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [
                {
                  "name": "",
                  "position": [
                    0,
                    4,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "BoxGeometry",
                    "parameters": {
                      "width": 40,
                      "height": 22,
                      "depth": 26
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#9fc1fa",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                },
                {
                  "name": "",
                  "position": [
                    0,
                    38,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "BoxGeometry",
                    "parameters": {
                      "width": 46,
                      "height": 50,
                      "depth": 28
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#006cfa",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                },
                {
                  "name": "",
                  "position": [
                    0,
                    60,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "BoxGeometry",
                    "parameters": {
                      "width": 58,
                      "height": 11,
                      "depth": 26
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#ae4751",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                },
                {
                  "name": "",
                  "position": [
                    0,
                    16,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "BoxGeometry",
                    "parameters": {
                      "width": 42,
                      "height": 10,
                      "depth": 28
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#ae4751",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                },
                {
                  "name": "head",
                  "position": [
                    0,
                    148,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [
                    {
                      "name": "",
                      "position": [
                        0,
                        2,
                        0
                      ],
                      "rotation": [
                        0,
                        0,
                        0
                      ],
                      "scale": [
                        1,
                        1,
                        1
                      ],
                      "visible": true,
                      "children": [],
                      "geometry": {
                        "type": "BoxGeometry",
                        "parameters": {
                          "width": 12,
                          "height": 6,
                          "depth": 12
                        }
                      },
                      "material": {
                        "type": "MeshLambertMaterial",
                        "color": "#e8c39a",
                        "emissive": "#000000",
                        "emissiveIntensity": 1,
                        "metalness": 0,
                        "roughness": 1,
                        "transparent": false,
                        "opacity": 1
                      }
                    },
                    {
                      "name": "",
                      "position": [
                        0,
                        18,
                        0
                      ],
                      "rotation": [
                        0,
                        0,
                        0
                      ],
                      "scale": [
                        1,
                        1,
                        1
                      ],
                      "visible": true,
                      "children": [],
                      "geometry": {
                        "type": "BoxGeometry",
                        "parameters": {
                          "width": 25,
                          "height": 22,
                          "depth": 23
                        }
                      },
                      "material": {
                        "type": "MeshLambertMaterial",
                        "color": "#e8c39a",
                        "emissive": "#000000",
                        "emissiveIntensity": 1,
                        "metalness": 0,
                        "roughness": 1,
                        "transparent": false,
                        "opacity": 1
                      }
                    },
                    {
                      "name": "",
                      "position": [
                        0,
                        27,
                        0
                      ],
                      "rotation": [
                        0,
                        0,
                        0
                      ],
                      "scale": [
                        1,
                        1,
                        1
                      ],
                      "visible": true,
                      "children": [],
                      "geometry": {
                        "type": "BoxGeometry",
                        "parameters": {
                          "width": 27,
                          "height": 8,
                          "depth": 25
                        }
                      },
                      "material": {
                        "type": "MeshLambertMaterial",
                        "color": "#ae4751",
                        "emissive": "#000000",
                        "emissiveIntensity": 1,
                        "metalness": 0,
                        "roughness": 1,
                        "transparent": false,
                        "opacity": 1
                      }
                    }
                  ]
                },
                {
                  "name": "armL",
                  "position": [
                    -30,
                    140,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [
                    {
                      "name": "",
                      "position": [
                        0,
                        -16,
                        0
                      ],
                      "rotation": [
                        0,
                        0,
                        0
                      ],
                      "scale": [
                        1,
                        1,
                        1
                      ],
                      "visible": true,
                      "children": [],
                      "geometry": {
                        "type": "BoxGeometry",
                        "parameters": {
                          "width": 14,
                          "height": 32,
                          "depth": 16
                        }
                      },
                      "material": {
                        "type": "MeshLambertMaterial",
                        "color": "#006cfa",
                        "emissive": "#000000",
                        "emissiveIntensity": 1,
                        "metalness": 0,
                        "roughness": 1,
                        "transparent": false,
                        "opacity": 1
                      }
                    },
                    {
                      "name": "",
                      "position": [
                        0,
                        -44,
                        0
                      ],
                      "rotation": [
                        0,
                        0,
                        0
                      ],
                      "scale": [
                        1,
                        1,
                        1
                      ],
                      "visible": true,
                      "children": [],
                      "geometry": {
                        "type": "BoxGeometry",
                        "parameters": {
                          "width": 12,
                          "height": 30,
                          "depth": 14
                        }
                      },
                      "material": {
                        "type": "MeshLambertMaterial",
                        "color": "#e8c39a",
                        "emissive": "#000000",
                        "emissiveIntensity": 1,
                        "metalness": 0,
                        "roughness": 1,
                        "transparent": false,
                        "opacity": 1
                      }
                    }
                  ]
                },
                {
                  "name": "armR",
                  "position": [
                    30,
                    140,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [
                    {
                      "name": "",
                      "position": [
                        0,
                        -16,
                        0
                      ],
                      "rotation": [
                        0,
                        0,
                        0
                      ],
                      "scale": [
                        1,
                        1,
                        1
                      ],
                      "visible": true,
                      "children": [],
                      "geometry": {
                        "type": "BoxGeometry",
                        "parameters": {
                          "width": 14,
                          "height": 32,
                          "depth": 16
                        }
                      },
                      "material": {
                        "type": "MeshLambertMaterial",
                        "color": "#006cfa",
                        "emissive": "#000000",
                        "emissiveIntensity": 1,
                        "metalness": 0,
                        "roughness": 1,
                        "transparent": false,
                        "opacity": 1
                      }
                    },
                    {
                      "name": "",
                      "position": [
                        0,
                        -44,
                        0
                      ],
                      "rotation": [
                        0,
                        0,
                        0
                      ],
                      "scale": [
                        1,
                        1,
                        1
                      ],
                      "visible": true,
                      "children": [],
                      "geometry": {
                        "type": "BoxGeometry",
                        "parameters": {
                          "width": 12,
                          "height": 30,
                          "depth": 14
                        }
                      },
                      "material": {
                        "type": "MeshLambertMaterial",
                        "color": "#e8c39a",
                        "emissive": "#000000",
                        "emissiveIntensity": 1,
                        "metalness": 0,
                        "roughness": 1,
                        "transparent": false,
                        "opacity": 1
                      }
                    },
                    {
                      "name": "weapon",
                      "position": [
                        30,
                        90,
                        0
                      ],
                      "rotation": [
                        -0.25,
                        0,
                        0
                      ],
                      "scale": [
                        1,
                        1,
                        1
                      ],
                      "visible": true,
                      "children": [
                        {
                          "name": "",
                          "position": [
                            0,
                            0,
                            0
                          ],
                          "rotation": [
                            0,
                            0,
                            0
                          ],
                          "scale": [
                            1,
                            1,
                            1
                          ],
                          "visible": true,
                          "children": [],
                          "geometry": {
                            "type": "BoxGeometry",
                            "parameters": {
                              "width": 9,
                              "height": 9,
                              "depth": 58
                            }
                          },
                          "material": {
                            "type": "MeshLambertMaterial",
                            "color": "#c9d2dd",
                            "emissive": "#000000",
                            "emissiveIntensity": 1,
                            "metalness": 0,
                            "roughness": 1,
                            "transparent": false,
                            "opacity": 1
                          }
                        },
                        {
                          "name": "",
                          "position": [
                            0,
                            -10,
                            -8
                          ],
                          "rotation": [
                            0,
                            0,
                            0
                          ],
                          "scale": [
                            1,
                            1,
                            1
                          ],
                          "visible": true,
                          "children": [],
                          "geometry": {
                            "type": "BoxGeometry",
                            "parameters": {
                              "width": 10,
                              "height": 16,
                              "depth": 12
                            }
                          },
                          "material": {
                            "type": "MeshLambertMaterial",
                            "color": "#9fc1fa",
                            "emissive": "#000000",
                            "emissiveIntensity": 1,
                            "metalness": 0,
                            "roughness": 1,
                            "transparent": false,
                            "opacity": 1
                          }
                        }
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "name": "legL",
              "position": [
                -18,
                84,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [
                {
                  "name": "",
                  "position": [
                    0,
                    -21,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "BoxGeometry",
                    "parameters": {
                      "width": 22,
                      "height": 42,
                      "depth": 24
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#9fc1fa",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                },
                {
                  "name": "",
                  "position": [
                    0,
                    -58,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "BoxGeometry",
                    "parameters": {
                      "width": 19,
                      "height": 40,
                      "depth": 21
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#9fc1fa",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                },
                {
                  "name": "",
                  "position": [
                    0,
                    -74,
                    4
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "BoxGeometry",
                    "parameters": {
                      "width": 22,
                      "height": 12,
                      "depth": 32
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#ae4751",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                }
              ]
            },
            {
              "name": "legR",
              "position": [
                18,
                84,
                0
              ],
              "rotation": [
                0,
                0,
                0
              ],
              "scale": [
                1,
                1,
                1
              ],
              "visible": true,
              "children": [
                {
                  "name": "",
                  "position": [
                    0,
                    -21,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "BoxGeometry",
                    "parameters": {
                      "width": 22,
                      "height": 42,
                      "depth": 24
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#9fc1fa",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                },
                {
                  "name": "",
                  "position": [
                    0,
                    -58,
                    0
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "BoxGeometry",
                    "parameters": {
                      "width": 19,
                      "height": 40,
                      "depth": 21
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#9fc1fa",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                },
                {
                  "name": "",
                  "position": [
                    0,
                    -74,
                    4
                  ],
                  "rotation": [
                    0,
                    0,
                    0
                  ],
                  "scale": [
                    1,
                    1,
                    1
                  ],
                  "visible": true,
                  "children": [],
                  "geometry": {
                    "type": "BoxGeometry",
                    "parameters": {
                      "width": 22,
                      "height": 12,
                      "depth": 32
                    }
                  },
                  "material": {
                    "type": "MeshLambertMaterial",
                    "color": "#ae4751",
                    "emissive": "#000000",
                    "emissiveIntensity": 1,
                    "metalness": 0,
                    "roughness": 1,
                    "transparent": false,
                    "opacity": 1
                  }
                }
              ]
            }
          ]
        }
      ]
    },
    "partNames": [
      "body",
      "torso",
      "head",
      "armL",
      "armR",
      "legL",
      "legR",
      "weapon"
    ],
    "bounds": {
      "height": 180,
      "radius": 65
    }
  },
  "animations": {
    "idle": {
      "duration": 2,
      "loop": true,
      "keys": {
        "body": {
          "0.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "0.50": {
            "position": [
              0,
              0.8,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "1.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "1.50": {
            "position": [
              0,
              -0.8,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "2.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          }
        },
        "torso": {
          "0.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "1.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0.02
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "2.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          }
        },
        "head": {
          "0.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "0.75": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0.15,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "1.50": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              -0.1,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "2.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          }
        },
        "armL": {
          "0.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              -0.1,
              0,
              -0.1
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "1.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              -0.1,
              0,
              -0.05
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "2.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              -0.1,
              0,
              -0.1
            ],
            "scale": [
              1,
              1,
              1
            ]
          }
        },
        "armR": {
          "0.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              -0.1,
              0,
              0.1
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "1.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              -0.1,
              0,
              0.05
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "2.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              -0.1,
              0,
              0.1
            ],
            "scale": [
              1,
              1,
              1
            ]
          }
        },
        "legL": {
          "0.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0.02,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "1.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              -0.02,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "2.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0.02,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          }
        },
        "legR": {
          "0.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              -0.02,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "1.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0.02,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "2.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              -0.02,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          }
        },
        "weapon": {
          "0.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "1.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "2.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          }
        }
      }
    },
    "walk": {
      "duration": 1,
      "loop": true,
      "keys": {
        "body": {
          "0.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "0.25": {
            "position": [
              0,
              1.5,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "0.50": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "0.75": {
            "position": [
              0,
              1.5,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "1.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          }
        },
        "torso": {
          "0.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0.04
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "0.50": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              -0.04
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "1.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0.04
            ],
            "scale": [
              1,
              1,
              1
            ]
          }
        },
        "head": {
          "0.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "0.50": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0.1,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "1.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          }
        },
        "armL": {
          "0.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              -0.8,
              0,
              -0.1
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "0.50": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0.6,
              0,
              -0.1
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "1.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              -0.8,
              0,
              -0.1
            ],
            "scale": [
              1,
              1,
              1
            ]
          }
        },
        "armR": {
          "0.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0.6,
              0,
              0.1
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "0.50": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              -0.8,
              0,
              0.1
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "1.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0.6,
              0,
              0.1
            ],
            "scale": [
              1,
              1,
              1
            ]
          }
        },
        "legL": {
          "0.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              -0.55,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "0.25": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "0.50": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0.55,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "0.75": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "1.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              -0.55,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          }
        },
        "legR": {
          "0.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0.55,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "0.25": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "0.50": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              -0.55,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "0.75": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "1.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0.55,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          }
        },
        "weapon": {
          "0.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "0.50": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "1.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          }
        }
      }
    },
    "attack": {
      "duration": 0.6,
      "loop": false,
      "keys": {
        "body": {
          "0.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "0.30": {
            "position": [
              0,
              -1,
              0
            ],
            "rotation": [
              0.1,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "0.60": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          }
        },
        "torso": {
          "0.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "0.20": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              -0.7,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "0.40": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "0.60": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          }
        },
        "head": {
          "0.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "0.20": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0.2,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "0.60": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          }
        },
        "armL": {
          "0.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              -0.1,
              0,
              -0.1
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "0.30": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              -0.5,
              0.2,
              -0.2
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "0.60": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              -0.1,
              0,
              -0.1
            ],
            "scale": [
              1,
              1,
              1
            ]
          }
        },
        "armR": {
          "0.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              -0.1,
              0,
              0.1
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "0.15": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              -1.6,
              0,
              0.1
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "0.30": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0.2,
              0,
              0.1
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "0.60": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              -0.1,
              0,
              0.1
            ],
            "scale": [
              1,
              1,
              1
            ]
          }
        },
        "legL": {
          "0.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0.02,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "0.30": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              -0.2,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "0.60": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0.02,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          }
        },
        "legR": {
          "0.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              -0.02,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "0.30": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0.2,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "0.60": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              -0.02,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          }
        },
        "weapon": {
          "0.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "0.15": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              -0.2,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "0.30": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0.1,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "0.60": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          }
        }
      }
    },
    "death": {
      "duration": 1.5,
      "loop": false,
      "keys": {
        "body": {
          "0.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "0.50": {
            "position": [
              0,
              -5,
              0
            ],
            "rotation": [
              0.5,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "1.00": {
            "position": [
              0,
              -15,
              0
            ],
            "rotation": [
              1.3,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "1.50": {
            "position": [
              0,
              -20,
              0
            ],
            "rotation": [
              1.57,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          }
        },
        "torso": {
          "0.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "1.50": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              1.57,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          }
        },
        "head": {
          "0.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "1.50": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0.5,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          }
        },
        "armL": {
          "0.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              -0.1,
              0,
              -0.1
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "1.50": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              -1.2,
              0,
              -0.5
            ],
            "scale": [
              1,
              1,
              1
            ]
          }
        },
        "armR": {
          "0.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              -0.1,
              0,
              0.1
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "1.50": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              -1.2,
              0,
              0.5
            ],
            "scale": [
              1,
              1,
              1
            ]
          }
        },
        "legL": {
          "0.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0.02,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "1.50": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              -0.5,
              0,
              0.3
            ],
            "scale": [
              1,
              1,
              1
            ]
          }
        },
        "legR": {
          "0.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              -0.02,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "1.50": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              -0.5,
              0,
              -0.3
            ],
            "scale": [
              1,
              1,
              1
            ]
          }
        },
        "weapon": {
          "0.00": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          },
          "1.50": {
            "position": [
              0,
              0,
              0
            ],
            "rotation": [
              0,
              0,
              0
            ],
            "scale": [
              1,
              1,
              1
            ]
          }
        }
      }
    }
  }
};